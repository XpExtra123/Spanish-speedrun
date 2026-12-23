/* Camino Español — Course Lessons Part 3 of 3 (Units 6–9, B1–C2, 17 lessons).
   Appends to COURSE_LESSONS defined in course-1.js. Do NOT redeclare COURSE_UNITS or COURSE_LESSONS.
   Original prose synthesizing methods from StudySpanish.com, FSI Spanish Basic Course,
   Language Transfer Complete Spanish, Real Fast Spanish, Dreaming Spanish comprehensible input,
   Paul Nation's 4-Strand model, and the Instituto Cervantes CEFR B1–C2 Plan Curricular.
   Latin American Spanish first (ustedes, seseo, neutral LatAm defaults; Spain noted passively where helpful). */

COURSE_LESSONS.push(
  /* ==================== UNIT 6: Unlocking the Subjunctive Mood (B1–B2/C1) ==================== */
  {
    id: 'u6l1',
    unit: 'u6',
    num: '6.1',
    level: 'B1',
    mins: 9,
    title: 'What the Subjunctive Actually Is & How to Form It',
    sub: 'Stop fearing the mood: see why it is a camera lens (not a tense), then build every form with yo-drop-o plus DISHES.',
    sourceNote: 'Original synthesis inspired by Language Transfer Complete Spanish, StudySpanish.com, and Instituto Cervantes B1 Plan Curricular.',
    goals: [
      'Separate mood (attitude toward reality) from tense (time) so the subjunctive clicks conceptually.',
      'Build any regular, yo-irregular, stem-changing, or -car/-gar/-zar present subjunctive from the yo form.',
      'Master all six DISHES irregulars (dar, ir, saber, haber, estar, ser) and their key accent marks.',
      'Spot the vowel-flip sound signal instantly when listening to Latin American speakers.'
    ],
    patterns: ['sb1', 'sb2'],
    blocks: [
      {
        t: 'explain',
        h: 'The Big Unlock: Mood Is a Lens, Not a Clock',
        p: [
          'Most learners freeze at the word *subjunctive* because textbooks introduce it like a brand-new monster tense. It is not. **Tense** tells you *when* something happens (present, past, future). **Mood** tells you *how the speaker relates to it* — whether you are stamping a sentence as a **fact** or filtering it through desire, emotion, doubt, or open possibility.',
          'Think of **indicative** (*habla, come, vive*) as a plain security camera reporting what you see as real: *Sé que viene* (I know she is coming). Think of **subjunctive** (*hable, coma, viva*) as a tinted lens you snap onto the camera the moment you stop asserting a fact and start wanting, feeling, doubting, or imagining: *Espero que venga* (I hope she comes).',
          'English actually still has faint traces of the subjunctive: *"I suggest he **be** on time"* and *"If I **were** you."* Spanish simply kept that lens polished and uses it constantly every single hour of the day.'
        ]
      },
      {
        t: 'steps',
        h: 'The 3-Step Formation Recipe (Works on 99% of Verbs)',
        items: [
          ['1. Start at present yo', 'Take the **yo** present indicative form — not the infinitive! That single trick captures irregular yo stems automatically: *tener → tengo*, *hacer → hago*, *salir → salgo*, *conocer → conozco*, *decir → digo*.', 'tengo, hago, salgo, conozco, digo'],
          ['2. Drop the final -o', 'Peel off that **-o** to expose the true subjunctive stem: *teng-*, *hag-*, *salg-*, *conozc-*, *dig-*. Regular verbs stay super clean: *habl-*, *com-*, *viv-*.', 'hablar, comer, vivir'],
          ['3. Flip the theme vowel', '**-ar** verbs flip to **-e** endings (*-e, -es, -e, -emos, -en*). **-er** and **-ir** verbs flip to **-a** endings (*-a, -as, -a, -amos, -an*). Notice **yo** and **él/ella/usted** share the exact same form!', 'hable, coma, viva, tenga, haga'],
          ['4. Protect the sound', 'Only for **-ar** verbs ending in **-car, -gar, -zar**, swap the spelling before **-e** so the consonant keeps its original sound: *buscar → busque*, *llegar → llegue*, *empezar → empiece* (remember Latin American *seseo*!).', 'busque, llegue, empiece']
        ]
      },
      {
        t: 'table',
        h: 'Present Subjunctive Patterns (Latin American ustedeo — No vosotros)',
        cols: ['Verb Type', 'yo / él / ella / ud.', 'tú', 'nosotros', 'ustedes / ellos'],
        rows: [
          ['-ar (hablar)', { es: 'hable', en: 'speak' }, { es: 'hables' }, { es: 'hablemos' }, { es: 'hablen' }],
          ['-er (comer)', { es: 'coma', en: 'eat' }, { es: 'comas' }, { es: 'comamos' }, { es: 'coman' }],
          ['-ir (vivir)', { es: 'viva', en: 'live' }, { es: 'vivas' }, { es: 'vivamos' }, { es: 'vivan' }],
          ['yo-irregular (tener)', { es: 'tenga', en: 'from tengo' }, { es: 'tengas' }, { es: 'tengamos' }, { es: 'tengan' }],
          ['-ar boot (pensar)', { es: 'piense', en: 'keeps ie' }, { es: 'pienses' }, { es: 'pensemos', en: 'no shift' }, { es: 'piensen' }],
          ['-ir boot (dormir)', { es: 'duerma', en: 'o → ue' }, { es: 'duermas' }, { es: 'durmamos', en: 'o → u!' }, { es: 'duerman' }],
          ['-ir boot (pedir)', { es: 'pida', en: 'e → i' }, { es: 'pidas' }, { es: 'pidamos', en: 'keeps i!' }, { es: 'pidan' }]
        ]
      },
      {
        t: 'tip',
        kind: 'hack',
        h: 'Why the Vowel Flip Actually Helps Your Ear',
        body: 'In normal conversation, **-ar** verbs wear **a** (*habla*) and **-er/-ir** verbs wear **e** (*come, vive*). Swapping those vowels (*hable, coma, viva*) acts like an instant yellow highlighter for the listener. Notice also that **-ar** and **-er** stem-changers stay strictly in the boot (*pensemos, volvamos*), while **-ir** stem-changers sneak a smaller single-letter shift into **nosotros** (*durmamos, sintamos, pidamos*) — the exact same vowel shift you see in third-person preterite!'
      },
      {
        t: 'table',
        h: 'DISHES: The Only Six Verbs That Refuse the yo-drop-o Rule',
        cols: ['DISHES', 'Verb', 'yo / él / ella / ud.', 'tú', 'nosotros', 'ustedes / ellos'],
        rows: [
          ['D', 'dar (to give)', { es: 'dé', en: 'accent on yo/él/ud.!' }, { es: 'des' }, { es: 'demos' }, { es: 'den' }],
          ['I', 'ir (to go)', { es: 'vaya' }, { es: 'vayas' }, { es: 'vayamos' }, { es: 'vayan' }],
          ['S', 'saber (to know)', { es: 'sepa', en: 'old Latin stem' }, { es: 'sepas' }, { es: 'sepamos' }, { es: 'sepan' }],
          ['H', 'haber (there is / aux.)', { es: 'haya', en: 'with y, not ll' }, { es: 'hayas' }, { es: 'hayamos' }, { es: 'hayan' }],
          ['E', 'estar (to be)', { es: 'esté', en: 'accent matters!' }, { es: 'estés' }, { es: 'estemos' }, { es: 'estén' }],
          ['S', 'ser (to be)', { es: 'sea' }, { es: 'seas' }, { es: 'seamos' }, { es: 'sean' }]
        ]
      },
      {
        t: 'contrast',
        h: 'Classic Formation Traps to Catch Early',
        items: [
          { bad: 'Espero que él saba la respuesta.', good: 'Espero que él sepa la respuesta.', say: 'Espero que él sepa la respuesta.', why: '*Saber* is the first **S** in **DISHES**. Because present *yo* is *sé* (no *-o* to drop), it leaps to its historical root **sepa**.' },
          { bad: 'Ojalá no este lloviendo.', good: 'Ojalá no esté lloviendo.', say: 'Ojalá no esté lloviendo.', why: 'Without the accent mark, *este* means **"this"** (masculine adjective). **Esté, estés, estén** always wear a tilde to keep the stress on the final syllable.' },
          { bad: 'Quiero que busces el archivo.', good: 'Quiero que busques el archivo.', say: 'Quiero que busques el archivo.', why: 'A **c** before **e** turns soft like /s/. Swap **c → qu** so *buscar* keeps its hard /k/ sound: **busque, busques, busquemos**.' },
          { bad: 'Espero que tu amigo tiena tiempo.', good: 'Espero que tu amigo tenga tiempo.', say: 'Espero que tu amigo tenga tiempo.', why: 'Always start from present **yo** (*tengo*), never from *tiene*. Dropping **-o** preserves the **g**: **tenga**.' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Listening for the Flip in Real Life',
        setting: 'Coworking space in Bogotá, Friday afternoon',
        lines: [
          { who: 'Valeria', sex: 'f', es: '¿Ya salió la versión final del presupuesto?', en: 'Did the final version of the budget come out yet?' },
          { who: 'Tomás', sex: 'm', es: 'Todavía no. Ojalá esté lista antes de las cinco y no haya más cambios.', en: 'Not yet. Hopefully it is ready before five and there are no more changes.', note: 'Two **DISHES** forms in one breath: **esté** (*estar*) and **haya** (*haber*).' },
          { who: 'Valeria', sex: 'f', es: 'Avísame cuando llegue el correo para que yo tenga tiempo de revisarlo.', en: 'Let me know when the email arrives so I have time to review it.', note: '**Llegue** protects the hard /g/ sound of *llegar*; **tenga** comes straight from *yo tengo*.' },
          { who: 'Tomás', sex: 'm', es: 'Claro. Ojalá todo nos salga bien y podamos ir a descansar.', en: 'Sure. Hopefully everything turns out well for us and we can go rest.', note: '**Salga** (*salgo → salga*) and **podamos** (*-er* boot verb: no shift in *nosotros*!).' }
        ]
      },
      {
        t: 'try',
        q: 'What is the present subjunctive form of "dormir" for "nosotros"?',
        opts: ['dormamos', 'duermamos', 'durmamos', 'dormimos'],
        a: 'durmamos',
        say: 'durmamos',
        why: '**-ir** stem-changing verbs apply a smaller **e→i** or **o→u** shift in *nosotros*! So *dormir* becomes **durmamos** (just like *sentir → sintamos* and *pedir → pidamos*).'
      },
      {
        t: 'try',
        q: 'Which form correctly completes: "Necesito que ustedes ___ (pagar) la factura hoy"?',
        opts: ['pagen', 'paguen', 'pagan', 'pagarán'],
        a: 'paguen',
        say: 'Necesito que ustedes paguen la factura hoy.',
        why: '*Pagar* is a **-gar** verb, so before **-e** you add **u** to protect the hard /g/ sound: **paguen**. (Note: avoid *pagen* — *g* before *e* sounds like /h/!)'
      },
      {
        t: 'try',
        q: 'Which of these belongs to the DISHES irregular group AND carries a written accent to distinguish it from a preposition?',
        opts: ['sea', 'sepa', 'vaya', 'dé'],
        a: 'dé',
        say: 'dé',
        why: '**Dé** (present subjunctive of *dar* for *yo/él/ella/ud.*) wears an accent mark to separate it from **de** ("of / from").'
      },
      {
        t: 'try',
        q: 'Which statement best captures what the subjunctive actually is in Spanish?',
        opts: [
          'A tense used strictly to talk about future actions',
          'A mood showing the speaker filters an event through desire, emotion, doubt, or non-assertion',
          'A polite verb form reserved only for usted and strangers',
          'A literary ending that Latin Americans no longer use aloud'
        ],
        a: 'A mood showing the speaker filters an event through desire, emotion, doubt, or non-assertion',
        why: 'The subjunctive is a **mood**, not a tense — and Latin Americans use it every minute in warm wishes, reactions, doubts, and everyday requests.'
      }
    ],
    vocab: [
      ['el deseo', 'wish / desire', 'm'],
      ['la duda', 'doubt', 'f'],
      ['el modo', 'mood / way', 'm'],
      ['el tiempo verbal', 'verb tense', 'm'],
      ['la factura', 'invoice / bill', 'f'],
      ['el presupuesto', 'budget', 'm'],
      ['ojalá', 'I hope / hopefully'],
      ['revisar', 'to review / check'],
      ['salir bien', 'to turn out well'],
      ['avisar', 'to let someone know']
    ]
  },

  {
    id: 'u6l2',
    unit: 'u6',
    num: '6.2',
    level: 'B1',
    mins: 10,
    title: 'WEIRDO Triggers: Wishes, Emotions, Requests, Doubt & Ojalá',
    sub: 'Turn every subjunctive choice into one clean reflex: two clauses, one "non-fact" trigger, plus knowing when to skip que altogether.',
    sourceNote: 'Original synthesis drawing on StudySpanish.com, Real Fast Spanish, FSI Spanish Basic Course, and CEFR B1 descriptors.',
    goals: [
      'Recognize all six WEIRDO trigger families plus ojalá and impersonal judgments.',
      'Know instantly when to drop que and use a plain infinitive (same-subject shortcut).',
      'Flip creer, pensar, and estar seguro cleanly between indicative (affirmative) and subjunctive (negated).',
      'Use warm, natural Latin American wish and request frames in conversation.'
    ],
    patterns: ['sb3', 'sb4', 'sb5'],
    blocks: [
      {
        t: 'explain',
        h: 'One Principle Wearing Six Masks',
        p: [
          'The acronym **WEIRDO** is famous because it gives your brain a fast checklist until instinct takes over. Under the hood, though, all six letters share a single engine: **Subject 1** expresses a reaction, want, push, or uncertainty — **que** opens the second clause — and **Subject 2** enters in the **subjunctive** because the speaker is *not* simply reporting a neutral fact.',
          'Think of **que** as the hinge connecting two mini-sentences: *Mi mamá quiere* (**hinge: que**) *yo **coma** verduras.* Whenever you catch that two-part skeleton with a non-fact trigger on the left, the verb on the right automatically flips its vowel.'
        ]
      },
      {
        t: 'table',
        h: 'The Complete WEIRDO Trigger Map',
        cols: ['Letter', 'Category', 'Everyday Triggers', 'Live Latin American Example'],
        rows: [
          ['W', 'Wishes & hope', 'querer, esperar, desear, preferir, ojalá', { es: 'Espero que te guste el café.', en: 'I hope you like the coffee.' }],
          ['E', 'Emotions', 'alegrarse de, dar miedo/pena, molestar, sorprender', { es: 'Me alegra que estés aquí.', en: 'I am glad you are here.' }],
          ['I', 'Impersonal judgments', 'es importante / bueno / raro / necesario / una lástima', { es: 'Es mejor que salgamos ya.', en: 'It is better that we leave now.' }],
          ['R', 'Requests & influence', 'pedir, recomendar, sugerir, decir (tell to), prohibir', { es: 'Te recomiendo que vayas temprano.', en: 'I recommend you go early.' }],
          ['D', 'Doubt & denial', 'dudar, negar, no creer, no pensar, no estar seguro', { es: 'No creo que alcance el tiempo.', en: 'I do not think time will be enough.' }],
          ['O', 'Ojalá (+ maybe)', 'ojalá (que), tal vez, quizás, acaso', { es: 'Ojalá no llueva esta noche.', en: 'Hopefully it does not rain tonight.' }]
        ]
      },
      {
        t: 'explain',
        h: 'Two Rules That Save You Half the Subjunctives You Think You Need',
        p: [
          '**1. The Same-Subject Infinitive Shortcut:** If Subject 1 and Subject 2 are the *exact same person*, do **not** use *que* or the subjunctive! Just plug in the **infinitive**: *Quiero **ir*** (not *quiero que yo vaya*); *Me alegra **verte*** (glad to see you); *Es importante **dormir** bien* (general advice with no named person).',
          '**2. The Polarity Switch on Belief Verbs:** Verbs of *thinking, believing, and certainty* (**creer, pensar, opinar, estar seguro de, parecer**) declare a fact when affirmative — so they take **indicative**: *Creo que **viene**.* Flip them negative or genuinely doubting, and certainty evaporates — so they flip to **subjunctive**: *No creo que **venga**.* Note *es verdad / es cierto / es obvio* follow the exact same switch!'
        ]
      },
      {
        t: 'contrast',
        h: 'Spot the Real-World Mistakes Learners Make',
        items: [
          { bad: 'Espero que puedo acompañarte mañana.', good: 'Espero poder acompañarte mañana.', say: 'Espero poder acompañarte mañana.', why: 'Same subject (*I* hope *I* can)! Drop *que* and use the clean infinitive **poder**.' },
          { bad: 'Creo que ella tenga mucha razón.', good: 'Creo que ella tiene mucha razón.', say: 'Creo que ella tiene mucha razón.', why: 'Affirmative **creo que** asserts your belief as true — indicative **tiene**! Subjunctive arrives only if you say **No creo que tenga razón**.' },
          { bad: 'Te pido que me ayudas con la maleta.', good: 'Te pido que me ayudes con la maleta.', say: 'Te pido que me ayudes con la maleta.', why: '*Pedir que* is a request (**R** in WEIRDO) with two different subjects (*yo* → *tú*), so *ayudar* flips to **ayudes**.' },
          { bad: 'Es una lástima que no vienen a la cena.', good: 'Es una lástima que no vengan a la cena.', say: 'Es una lástima que no vengan a la cena.', why: 'Impersonal value judgment (*es una lástima que*) always triggers subjunctive — even when the fact is real! Spanish evaluates it emotionally.' }
        ]
      },
      {
        t: 'tip',
        kind: 'trap',
        h: 'The Secret Story Behind Ojalá (and Tal vez / Quizás)',
        body: '**Ojalá** entered Spanish centuries ago from Andalusian Arabic *in sha’ Allah* ("may God will it"). Because it already carries a prayer/wish inside it, it **always** takes the subjunctive — with or without *que* (*Ojalá te vaya bien* is warmer and more natural than *Ojalá que*). Meanwhile, **tal vez** and **quizás** are flexible mood dials: use **subjunctive** when the outcome feels genuinely uncertain (*Quizás llueva*) and **indicative** when you lean toward "probably yes" (*Quizás ya llegó*). Note *a lo mejor* ("probably / maybe") is a funny rebel that **always** stays indicative!'
      },
      {
        t: 'dialogue',
        h: 'WEIRDO in Full Flow at Home',
        setting: 'Shared apartment in Mexico City, planning a friend’s birthday',
        lines: [
          { who: 'Sofía', sex: 'f', es: '¿Crees que Diego llegue a tiempo para la sorpresa?', en: 'Do you think Diego will arrive on time for the surprise?', note: 'Even in a **question**, *¿Crees que...?* often invites subjunctive **llegue** when you are genuinely unsure!' },
          { who: 'Mateo', sex: 'm', es: 'Pues no estoy seguro de que salga temprano del trabajo, pero ojalá alcance.', en: 'Well I am not sure he will leave work early, but hopefully he makes it.', note: '**No estoy seguro de que + salga** (doubt) + **ojalá + alcance** (wish; *-zar → -ce*!).' },
          { who: 'Sofía', sex: 'f', es: 'Me da miedo que vea el pastel antes de tiempo. Es mejor que lo escondamos.', en: 'I am afraid he will see the cake too soon. It is better if we hide it.', note: '**Me da miedo que + vea** (emotion) + **es mejor que + escondamos** (impersonal judgment).' },
          { who: 'Mateo', sex: 'm', es: 'Sí, y le dije a Ana que nos avise cuando vengan subiendo.', en: 'Yes, and I told Ana to text us when they are coming up.', note: '**Decir** used as a **request/command** triggers subjunctive (**avise**)! When *decir* merely reports a fact (*me dijo que viene*), it stays indicative.' }
        ]
      },
      {
        t: 'tip',
        kind: 'latam',
        h: 'Subjunctive as Polite Warmth Across Latin America',
        body: 'In emails, WhatsApp voice notes, and cafés from Tijuana to Buenos Aires, the subjunctive softens directness into warmth. Compare blunt *Mándame el PDF* with friendly **Te agradezco que me mandes el PDF** or **Cuando puedas, mándamelo**. Even *decir* splits cleanly: *Me dijo que **trabaja** hoy* (reporting info) vs *Me dijo que **trabaje** hoy* (telling me to work!).'
      },
      {
        t: 'try',
        q: 'Which sentence correctly translates "I doubt that they know the address"?',
        opts: [
          'Dudo que saben la dirección.',
          'Dudo que sepan la dirección.',
          'Dudo saber la dirección.',
          'No dudo que sepan la dirección.'
        ],
        a: 'Dudo que sepan la dirección.',
        say: 'Dudo que sepan la dirección.',
        why: '**Dudar que** expresses doubt (**D**), with two subjects (*yo* → *ellos*). *Saber* is a **DISHES** irregular → **sepan**. (And *no dudar que* removes doubt, flipping back to indicative!)'
      },
      {
        t: 'try',
        q: 'Pick the natural Spanish for "We want to travel to Oaxaca next month."',
        opts: [
          'Queremos que viajemos a Oaxaca el próximo mes.',
          'Queremos viajar a Oaxaca el próximo mes.',
          'Queremos que vamos a Oaxaca el próximo mes.',
          'Queremos viajamos a Oaxaca el próximo mes.'
        ],
        a: 'Queremos viajar a Oaxaca el próximo mes.',
        say: 'Queremos viajar a Oaxaca el próximo mes.',
        why: 'When both actions belong to the **same subject** (*we* want *we* to travel), skip *que* and plug straight into the infinitive: **queremos viajar**.'
      },
      {
        t: 'try',
        q: 'Which mood fits in "Creo que el vuelo ___ (salir) a las ocho, pero no creo que ___ (llegar) puntual"?',
        opts: ['salga / llega', 'sale / llega', 'sale / llegue', 'salga / llegue'],
        a: 'sale / llegue',
        say: 'Creo que el vuelo sale a las ocho, pero no creo que llegue puntual.',
        why: 'Affirmative **creo que** asserts belief → indicative **sale**. Negated **no creo que** introduces doubt → subjunctive **llegue** (*llegar → llegue* to protect the hard /g/).'
      },
      {
        t: 'try',
        q: 'Which "maybe" expression stubbornly takes INDICATIVE instead of subjunctive?',
        opts: ['ojalá', 'tal vez', 'quizás', 'a lo mejor'],
        a: 'a lo mejor',
        say: 'A lo mejor llueve esta tarde.',
        why: '**A lo mejor** always stays indicative (*A lo mejor llueve / A lo mejor ya salió*), even though *ojalá* always takes subjunctive and *tal vez / quizás* take either!'
      }
    ],
    vocab: [
      ['la lástima', 'pity / shame', 'f'],
      ['el pastel', 'cake (LatAm default)', 'm'],
      ['la dirección', 'address / direction', 'f'],
      ['alcanzar', 'to be enough / reach'],
      ['esconder', 'to hide'],
      ['alegrarse de', 'to be glad about'],
      ['darse miedo / dar miedo', 'to scare / make afraid'],
      ['a lo mejor', 'maybe / probably (+ ind.)'],
      ['tal vez', 'maybe / perhaps'],
      ['puntual', 'on time / punctual']
    ]
  },

  {
    id: 'u6l3',
    unit: 'u6',
    num: '6.3',
    level: 'B2',
    mins: 10,
    title: 'Time Clauses (cuando), ESCAPA & Unknown Nouns',
    sub: 'Go beyond WEIRDO verbs: watch mood flip meaning in time clauses, lock down ESCAPA connectors, and tell specific people from wanted posters.',
    sourceNote: 'Original synthesis drawing on StudySpanish.com, FSI Spanish Basic Course, Dreaming Spanish input principles, and CEFR B2 Plan Curricular.',
    goals: [
      'Choose effortlessly between indicative and subjunctive after cuando, hasta que, en cuanto, and mientras.',
      'Master the six ESCAPA conjunctions that always take subjunctive (plus their same-subject infinitive twins).',
      'Distinguish known/specific nouns (indicative) from unknown, hypothetical, or nonexistent nouns (subjunctive).',
      'Apply the personal a naturally when shifting between known and unknown people.'
    ],
    patterns: ['sb6', 'sb7', 'sb8'],
    blocks: [
      {
        t: 'explain',
        h: 'The Subjunctive Leaves the Verb Box',
        p: [
          'So far, a main-clause verb (*quiero, dudo, me alegra*) waved the flag for the subjunctive. At **B2**, Spanish unlocks two even cooler places where the subjunctive runs the show with **no WEIRDO verb anywhere in sight**: **adverbial clauses** (time & condition) and **adjective clauses** (describing a noun that may not even exist yet).',
          'In both places, your mental test is ridiculously visual: **Has this already happened or do I already know it exists?** If yes, keep the plain **indicative** camera. If it lives strictly in the **unseen future** or in your **wishlist**, snap on the **subjunctive** lens.'
        ]
      },
      {
        t: 'table',
        h: 'Time Clauses: Habit & Past vs. Future & Command',
        cols: ['Connector', 'Meaning', 'Habit / Past → Indicative', 'Future / Command → Subjunctive'],
        rows: [
          ['cuando', 'when', { es: 'Cuando llueve, leo.', en: 'habit: whenever it rains' }, { es: 'Cuando llueva, leemos.', en: 'future: when it rains' }],
          ['hasta que', 'until', { es: 'Esperé hasta que llegó.', en: 'past fact' }, { es: 'Espera hasta que llegue.', en: 'future / command' }],
          ['en cuanto / tan pronto como', 'as soon as', { es: 'En cuanto entro, ceno.', en: 'daily habit' }, { es: 'En cuanto entres, cena.', en: 'upcoming event' }],
          ['mientras', 'while / as long as', { es: 'Mientras cocino, escucho radio.', en: 'simultaneous habit' }, { es: 'Mientras siga aquí, ayudaré.', en: 'future condition' }],
          ['después de que', 'after', { es: 'Se fue después de que hablé.', en: 'completed past' }, { es: 'Llámame después de que hables.', en: 'future event' }]
        ]
      },
      {
        t: 'contrast',
        h: 'Same Sentence, One Vowel Flip, Two Totally Different Worlds',
        items: [
          { left: 'Siempre que viaja, compra café.', leftEn: 'Whenever she travels, she buys coffee.', right: 'Cuando viaje a Colombia, comprará café.', rightEn: 'When she travels to Colombia, she will buy coffee.', why: 'Left is a repeatable **routine** (indicative *viaja*). Right looks ahead to an **unhappened future trip** (subjunctive *viaje*) — even though English uses present *"travels"* for both!' },
          { left: 'Busco un piso que tiene balcón.', leftEn: 'I am looking for a specific apartment that has a balcony (I saw it!).', right: 'Busco un apartamento que tenga balcón.', rightEn: 'I am looking for an apartment that has a balcony (any one!).', why: 'This is the **Known Photo vs. Wanted Poster** test! Left points to a real place you already have in mind (*tiene*); right describes your wishlist (*tenga*). Notice LatAm prefers *apartamento* / *depto*!' }
        ]
      },
      {
        t: 'table',
        h: 'ESCAPA: Six Connectors That ALWAYS Trigger Subjunctive',
        cols: ['Letter', 'Connector (+ que)', 'English', 'Same-Subject Infinitive Twin (No que!)'],
        rows: [
          ['E', { es: 'en caso de que', en: 'En caso de que llame...' }, 'in case', 'en caso de + infinitive'],
          ['S', { es: 'sin que', en: 'Salió sin que lo vieran.' }, 'without', 'sin + infinitive (Salió sin despedirse.)'],
          ['C', { es: 'con tal de que', en: 'Voy, con tal de que vengas.' }, 'provided that / as long as', 'con tal de + infinitive'],
          ['A', { es: 'antes de que', en: 'Sal antes de que cierre.' }, 'before (always future from ref!)', 'antes de + infinitive (antes de salir)'],
          ['P', { es: 'para que', en: 'Te lo digo para que sepas.' }, 'so that / in order that', 'para + infinitive (para saber)'],
          ['A', { es: 'a menos que', en: 'Vamos, a menos que llueva.' }, 'unless', '(usually keeps que + subjunctive)']
        ]
      },
      {
        t: 'explain',
        h: 'Adjective Clauses & Nonexistent Nouns',
        p: [
          'Whenever **que** describes a noun you **do not know, have not found, or are declaring does not exist**, snap on the subjunctive: *¿Hay alguien que **hable** quechua?* (Anyone at all?), *No conozco a nadie que **sepa** reparar esto* (Nobody exists who fits!), *No hay ningún restaurante que **abra** tan tarde.*',
          'Notice **antes de que** in **ESCAPA** — it takes the subjunctive *even in the past* (*Salió antes de que **llegara** el taxi*), because relative to the moment of leaving, the taxi had **not yet arrived**!'
        ]
      },
      {
        t: 'tip',
        kind: 'hack',
        h: 'Watch the Personal "a" Tag Along with Reality',
        body: 'In textbook Spanish, you say *Conozco **a** una médica que **habla** inglés* (a real, specific person → personal **a** + indicative) versus *Necesitamos una médica que **hable** inglés* (any qualified doctor → no personal **a** + subjunctive). Note one living exception: with *alguien / nadie*, Spanish **always** keeps the personal **a** (*¿Conoces **a** alguien que **sepa**?* / *No veo **a** nadie que **tenga** llave*).'
      },
      {
        t: 'dialogue',
        h: 'Apartment Hunting in Lima',
        setting: 'Miraflores, Lima — two friends scrolling listings over coffee',
        lines: [
          { who: 'Camila', sex: 'f', es: 'Busco un departamento que tenga buena luz y esté cerca del malecón.', en: 'I am looking for an apartment that gets good light and is near the boardwalk.', note: 'Wishlist mode (**tenga, esté**) — Camila has not found it yet!' },
          { who: 'Diego', sex: 'm', es: 'Yo conozco a una dueña que alquila un estudio lindo, pero no sé si siga disponible.', en: 'I know an owner who rents a cute studio, but I do not know if it is still available.', note: 'Real person known to Diego (**a una dueña que alquila** → indicative!), then doubt (**no sé si siga**, colloquial LatAm subjunctive!).' },
          { who: 'Camila', sex: 'f', es: 'Avísale antes de que lo tome otra persona, para que vayamos a verlo juntos.', en: 'Text her before someone else takes it, so that we can go see it together.', note: 'Two **ESCAPA** hits: **antes de que + tome** and **para que + vayamos**!' },
          { who: 'Diego', sex: 'm', es: 'Dale, te escribo apenas me responda. No hay nadie que encuentre mejores sitios que tú.', en: 'Alright, I will text you as soon as she replies. There is nobody who finds better spots than you.', note: 'Time clause pointing forward (**apenas me responda**) + negated existence (**no hay nadie que encuentre**).' }
        ]
      },
      {
        t: 'try',
        q: 'Complete: "Siempre tomo café cuando ___ (levantarse), pero mañana te llamo cuando ___ (salir) de casa."',
        opts: ['me levanto / salgo', 'me levante / salgo', 'me levanto / salga', 'me levante / salga'],
        a: 'me levanto / salga',
        say: 'Siempre tomo café cuando me levanto, pero mañana te llamo cuando salga de casa.',
        why: 'First clause is a **daily habit** (*siempre*) → indicative **me levanto**. Second clause points to a **future action** (*mañana*) → subjunctive **salga**!'
      },
      {
        t: 'try',
        q: 'Which option is grammatical for "I brushed my teeth before going to bed"?',
        opts: [
          'Me lavé los dientes antes de que acostarme.',
          'Me lavé los dientes antes de acostarme.',
          'Me lavé los dientes antes que me acuesto.',
          'Me lavé los dientes antes de me acueste.'
        ],
        a: 'Me lavé los dientes antes de acostarme.',
        say: 'Me lavé los dientes antes de acostarme.',
        why: 'Same subject (*I* brushed, *I* went to bed)! Drop **que** and use **antes de + infinitive** (**antes de acostarme**). Only use *antes de que + subjunctive* when the subject changes!'
      },
      {
        t: 'try',
        q: 'Which sentence says you have NOT found this software engineer yet?',
        opts: [
          'Busco a un ingeniero que sabe Python.',
          'Tengo un ingeniero que sabe Python.',
          'Busco un ingeniero que sepa Python.',
          'Conozco a un ingeniero que sepa Python.'
        ],
        a: 'Busco un ingeniero que sepa Python.',
        say: 'Busco un ingeniero que sepa Python.',
        why: 'Subjunctive **sepa** marks the noun as a **wanted poster** — unknown, hypothetical, not yet in hand.'
      },
      {
        t: 'try',
        q: 'Choose the right form: "Te dejo mi número en caso de que ___ (necesitar) ayuda."',
        opts: ['necesitas', 'necesitarás', 'necesites', 'necesitar'],
        a: 'necesites',
        say: 'Te dejo mi número en caso de que necesites ayuda.',
        why: '**En caso de que** is the **E** in **ESCAPA** — it *always* demands the subjunctive (**necesites**)!'
      }
    ],
    vocab: [
      ['el malecón', 'seafront boardwalk', 'm'],
      ['el dueño / la dueña', 'owner / landlord', 'mf'],
      ['alquilar', 'to rent (LatAm default)'],
      ['disponible', 'available'],
      ['a menos que', 'unless'],
      ['con tal de que', 'provided that / as long as'],
      ['en cuanto / apenas', 'as soon as'],
      ['en caso de que', 'in case'],
      ['sin que', 'without (+ clause)'],
      ['ningún / ninguno', 'no / not any']
    ]
  },

  {
    id: 'u6l4',
    unit: 'u6',
    num: '6.4',
    level: 'B2',
    mins: 10,
    title: 'Imperfect Subjunctive (-ra/-se), si Clauses & Polite quisiera',
    sub: 'Unlock past wishes, hypothetical "if" worlds, compound regrets (hubiera -do), and effortless LatAm courtesy with one genius stem trick.',
    sourceNote: 'Original synthesis drawing on StudySpanish.com, FSI Spanish Basic Course, Language Transfer Complete Spanish, and CEFR B2 Plan Curricular.',
    goals: [
      'Build any imperfect subjunctive from the ellos preterite stem (never memorizing a single extra irregular!).',
      'Use all three si clause formulas fluently — and banish "si tendría" forever.',
      'Combine haya + -do and hubiera + -do for past reactions and counterfactual regrets.',
      'Soften orders and wishes politely with quisiera, pudiera, and debiera.'
    ],
    patterns: ['sb9', 'sb10', 'sb11'],
    blocks: [
      {
        t: 'explain',
        h: 'The Highest-Leverage Upgrade in B2 Spanish',
        p: [
          'If present subjunctive lets you talk about what you want *now*, the **imperfect subjunctive** (*hablara, tuviera, fuera*) opens up three gorgeous territories at once: **hypothetical dreams** (*Si viviera en la playa...*), **past desires and triggers** (*Quería que vinieras*), and **velvet politeness** (*Quisiera un café, por favor*).',
          'Best news of the entire course: the imperfect subjunctive has **zero irregular verbs**. Not one! Every single strong preterite you learned earlier (*tuvieron, fueron, hicieron, pudieron, supieron, dijeron*) feeds right into this formula automatically.'
        ]
      },
      {
        t: 'steps',
        h: 'The Zero-Exception Formula (From ellos Preterite)',
        items: [
          ['1. Grab the ellos preterite', 'Take the third-person plural preterite: *hablaron, comieron, tuvieron, fueron, hicieron, dijeron, pudieron, durmieron*.', 'hablaron, tuvieron, fueron, hicieron'],
          ['2. Chop off -ron', 'What remains is the sacred stem: *habla-, comie-, tuvie-, fue-, hicie-, dije-, pudie-, durmie-*. Notice **ir** and **ser** stay twins (*fue-*)!', 'habla, tuvie, fue, hicie'],
          ['3. Plug in -ra endings', 'Add **-ra, -ras, -ra, -́ramos, -ran**. The **nosotros** form *always* takes a written accent on the vowel right before **-ramos** (*habláramos, tuviéramos, fuéramos*)!', 'hablara, tuviéramos, fueran'],
          ['4. Meet the -se twin', 'Every **-ra** form also has an identical **-se** partner (*hablase, tuviese, fuese*). You will hear **-ra** ~90% of the time in Latin American speech, and read **-se** often in novels and poetry.', 'hablase, tuviese, fuese']
        ]
      },
      {
        t: 'table',
        h: 'Imperfect Subjunctive & Polite Softeners in Action',
        cols: ['Infinitive', 'ellos Preterite', 'yo / él / ella / ud.', 'tú', 'nosotros (accent!)', 'ustedes / ellos'],
        rows: [
          ['hablar', 'hablaron', { es: 'hablara' }, { es: 'hablaras' }, { es: 'habláramos' }, { es: 'hablaran' }],
          ['tener', 'tuvieron', { es: 'tuviera' }, { es: 'tuvieras' }, { es: 'tuviéramos' }, { es: 'tuvieran' }],
          ['ir / ser', 'fueron', { es: 'fuera' }, { es: 'fueras' }, { es: 'fuéramos' }, { es: 'fueran' }],
          ['querer', 'quisieron', { es: 'quisiera', en: 'polite "I would like"' }, { es: 'quisieras' }, { es: 'quisiéramos' }, { es: 'quisieran' }],
          ['haber', 'hubieron', { es: 'hubiera', en: 'for regrets / past if' }, { es: 'hubieras' }, { es: 'hubiéramos' }, { es: 'hubieran' }]
        ]
      },
      {
        t: 'table',
        h: 'The Three si Clauses (Your Complete "If" Engine)',
        cols: ['Level of Reality', 'If-Clause (si)', 'Result Clause', 'Live Example'],
        rows: [
          ['1. Real / likely', 'si + **present indicative**', 'present / future / command', { es: 'Si tienes tiempo, llámame.', en: 'If you have time, call me.' }],
          ['2. Hypothetical (now)', 'si + **imp. subjunctive (-ra)**', '**conditional (-ría)**', { es: 'Si tuviera tiempo, viajaría más.', en: 'If I had time, I would travel more.' }],
          ['3. Counterfactual (past)', 'si + **hubiera + -do**', '**habría (o hubiera) + -do**', { es: 'Si hubiera salido antes, habría llegado.', en: 'If I had left earlier, I would have arrived.' }]
        ]
      },
      {
        t: 'explain',
        h: 'Compound Subjunctives: Present Perfect vs. Pluperfect',
        p: [
          'Two effortless building blocks put the subjunctive into the *past* using the past participle (**-ado / -ido**):',
          '• **Present Perfect Subjunctive (haya + -do):** use it when your reaction is **now**, looking back at a completed recent action: *Me alegra que* **hayas venido** (I am glad you *came*). *Espero que* **hayan descansado** (I hope you all *rested*).',
          '• **Pluperfect Subjunctive (hubiera + -do):** use it for **past regrets**, **third conditionals**, and reactions to events that happened *before* another past event: *Ojalá no* **hubiera dicho** *eso* (I wish I had not said that!). *Si lo* **hubiera sabido**, *te habría ayudado.*'
        ]
      },
      {
        t: 'contrast',
        h: 'Exterminate These Four B2 Errors on Sight',
        items: [
          { bad: 'Si tendría dinero, compraría esa casa.', good: 'Si tuviera dinero, compraría esa casa.', say: 'Si tuviera dinero, compraría esa casa.', why: 'Golden rule: **never put *-ría* directly inside a *si* clause**! The *si* half gets **-ra** (*tuviera*); the result half gets **-ría** (*compraría*).' },
          { bad: 'Me alegra que viniste ayer (very casual).', good: 'Me alegra que hayas venido ayer.', say: 'Me alegra que hayas venido ayer.', why: 'In standard careful Spanish, reacting now to a recent past fact takes **haya/hayas + -do** (or imperfect subjunctive *vinieras*). It sounds immediately polished!' },
          { bad: 'Ojalá fueramos vecinos.', good: 'Ojalá fuéramos vecinos.', say: 'Ojalá fuéramos vecinos.', why: 'Every single **nosotros** imperfect subjunctive needs a written tilde on the syllable before **-ramos** (*fuéramos, tuviéramos, pudiéramos, hablábamos* vs *habláramos*!).' },
          { bad: 'Quiero un café (stiff if barking at waiter).', good: 'Quisiera un café, por favor.', say: 'Quisiera un café, por favor.', why: '**Quisiera** ("I would like") is polite, soft, and beloved across Latin America — alongside **¿Me podría traer...?** and **¿Me regala...?** (Andes/Colombia).' }
        ]
      },
      {
        t: 'dialogue',
        h: 'What-Ifs Over Coffee in Santiago',
        setting: 'Lastarria neighborhood café, Santiago de Chile',
        lines: [
          { who: 'Mesera', sex: 'f', es: 'Buenas tardes, ¿qué les traigo?', en: 'Good afternoon, what can I bring you?' },
          { who: 'Javier', sex: 'm', es: 'Buenas tardes. Yo quisiera un cortado, y si pudiera traer un vaso de agua, genial.', en: 'Good afternoon. I would like a cortado, and if you could bring a glass of water, great.', note: 'Softened **quisiera** + **pudiera** — pure warmth without sounding servile.' },
          { who: 'Paula', sex: 'f', es: 'Qué bueno que hayas venido. Ojalá hubiera aceptado esa beca hace dos años.', en: 'So good that you came. I wish I had accepted that scholarship two years ago.', note: '**Hayas venido** (recent past reaction) + **Ojalá hubiera aceptado** (past regret!).' },
          { who: 'Javier', sex: 'm', es: 'Si la hubieras aceptado, quizás no habríamos empezado este proyecto juntos. ¡Tómalo por el lado bueno!', en: 'If you had accepted it, maybe we would not have started this project together. Look on the bright side!', note: 'Type 3 counterfactual: **si + hubieras aceptado → habríamos empezado**!' }
        ]
      },
      {
        t: 'tip',
        kind: 'latam',
        h: 'Is -ra Better Than -se in Latin America?',
        body: 'Yes for everyday speech! In Mexico, Colombia, Argentina, and across Latin America, **-ra** dominates casual conversation (over 90% of uses) — and **only -ra** (not *-se*) works in polite **quisiera / debiera / pudiera**. Still, learn to *recognize* **-se** instantly: writers like Amado Nervo, Borges, and journalists love alternating them (*hubiera / hubiese*, *fuera / fuese*) simply for rhythm and variety!'
      },
      {
        t: 'try',
        q: 'Which imperfect subjunctive comes from "hacer" for "nosotros"?',
        opts: ['hiciéramos', 'haciamos', 'hacíeramos', 'hagáramos'],
        a: 'hiciéramos',
        say: 'hiciéramos',
        why: 'Start from *ellos* preterite **hicieron**, drop **-ron** → *hicie-*, add **-ramos** with the accent before *-ramos*: **hiciéramos**!'
      },
      {
        t: 'try',
        q: 'Fix the classic error: "If I spoke Portuguese, I would move to Brazil."',
        opts: [
          'Si hablaría portugués, me mudaría a Brasil.',
          'Si hablara portugués, me mudaría a Brasil.',
          'Si hablo portugués, me mudaría a Brasil.',
          'Si hubiera hablado portugués, me mudaría a Brasil.'
        ],
        a: 'Si hablara portugués, me mudaría a Brasil.',
        say: 'Si hablara portugués, me mudaría a Brasil.',
        why: 'Hypothetical present/future Type 2 **si** clause: **si + imperfect subjunctive (hablara)** + **conditional (me mudaría)**. Never put *-ría* in the *si* clause!'
      },
      {
        t: 'try',
        q: 'Which sentence expresses regret about something that already happened yesterday?',
        opts: [
          'Ojalá llueva mañana.',
          'Ojalá no hubiera llovido ayer.',
          'Ojalá no llovería ayer.',
          'Espero que no lloviera mañana.'
        ],
        a: 'Ojalá no hubiera llovido ayer.',
        say: 'Ojalá no hubiera llovido ayer.',
        why: 'To wish the **past** had been different, pair **ojalá** with the pluperfect subjunctive (**hubiera + -do**): *Ojalá no hubiera llovido ayer*.'
      },
      {
        t: 'try',
        q: 'Which option correctly uses present perfect subjunctive?',
        opts: [
          'Me alegra que has llegado bien.',
          'Me alegra que hayas llegado bien.',
          'Me alegra que habrás llegado bien.',
          'Me alegra que llegas ayer.'
        ],
        a: 'Me alegra que hayas llegado bien.',
        say: 'Me alegra que hayas llegado bien.',
        why: 'Emotion in the present reacting to a **completed recent event** triggers **haya/hayas/haya + -do**: **Me alegra que hayas llegado bien**.'
      }
    ],
    vocab: [
      ['la beca', 'scholarship', 'f'],
      ['el proyecto', 'project', 'm'],
      ['el cortado', 'espresso with a splash of milk', 'm'],
      ['el lado bueno', 'the bright side', 'm'],
      ['arrepentirse', 'to regret'],
      ['aceptar', 'to accept'],
      ['quisiera', 'I would like (polite)'],
      ['ojalá hubiera', 'I wish ... had'],
      ['puntual', 'on time'],
      ['quizás', 'perhaps / maybe']
    ]
  },

  {
    id: 'u6l5',
    unit: 'u6',
    num: '6.5',
    level: 'C1',
    mins: 10,
    title: 'Sequence of Tenses, C1 Triggers & Fossil Future Subjunctive',
    sub: 'Master concordancia temporal, razor-sharp aunque and como si nuances, reduplicative idioms, and the legal/proverbial future subjunctive.',
    sourceNote: 'Original synthesis guided by Instituto Cervantes C1–C2 Plan Curricular, FSI Spanish Basic Course, and Real Fast Spanish.',
    goals: [
      'Align main-clause and subordinate-clause subjunctive tenses automatically (concordancia temporal).',
      'Wield aunque (fact vs. hypothesis), como si (+ -ra/-se), and no es que... sino que like a native editorialist.',
      'Produce reduplicative concessives (diga lo que diga, sea como sea) and independent wishes (¡que te vaya bien!).',
      'Recognize archaic future subjunctive fossils (-re / -iere) in proverbs, literature, and legal contracts.'
    ],
    patterns: ['sb12', 'sb13', 'sb14'],
    blocks: [
      {
        t: 'explain',
        h: 'Concordancia Temporal: Matching Your Gearbox',
        p: [
          'At C1, forming the subjunctive is easy — the artistry is **choosing which of the four subjunctive tenses** locks cleanly onto the main verb. Think of Spanish as a **two-gear transmission**: the **non-past gear** (present, future, command, present perfect) pairs with **present** or **present perfect** subjunctive; the **past/hypothetical gear** (preterite, imperfect, pluperfect, conditional) pairs with **imperfect** or **pluperfect** subjunctive.',
          'Once you feel that gear match, long multi-clause sentences glide effortlessly — *Me sorprendió que no **dijeran** nada* (past gear → imperfect subjunctive) versus *Me sorprende que no **digan** nada* (present gear → present subjunctive).'
        ]
      },
      {
        t: 'table',
        h: 'The Complete Sequence of Tenses Matrix',
        cols: ['Main Clause Gear', 'Same Time / Later', 'Earlier Action'],
        rows: [
          ['Present / Future / Command / Pres. Perf.', { es: 'Present subj. — Espero que llame.', en: 'ongoing or upcoming' }, { es: 'Pres. perf. subj. — Espero que haya llamado.', en: 'already done' }],
          ['Preterite / Imperfect / Pluperfect / Cond.', { es: 'Imp. subj. — Esperaba que llamara.', en: 'same time or later then' }, { es: 'Plup. subj. — Esperaba que hubiera llamado.', en: 'already done before then' }],
          ['Cross-time bridge (logic beats table!)', { es: 'Dudo que llegara ayer.', en: 'now doubting a past fact' }, { es: 'Ojalá no hubiera llovido ayer.', en: 'now regretting yesterday' }]
        ]
      },
      {
        t: 'explain',
        h: 'Three C1 Scalpel Triggers: aunque, como si & no es que... sino que',
        p: [
          '**1. aunque (fact vs. hypothesis):** Indicative reports a fact you *accept* is true (*Aunque* **llueve**, *salimos* — "Even though it is raining, we are going out"). Subjunctive treats it as a *hypothetical or irrelevant concession* (*Aunque* **llueva**, *salimos* — "Even if it rains, we are going out").',
          '**2. como si ("as if"):** Because a comparison to something unreal is *always* contrary to fact, **como si** takes the **imperfect or pluperfect subjunctive 100% of the time** — even after a present verb! *Habla como si* **supiera** *todo.* *Lloraba como si* **hubiera perdido** *su vida.*',
          '**3. no es que... sino que... ("it is not that... but rather..."):** You reject one explanation in the **subjunctive** (*No es que no* **quiera** *ir*), then give the real fact in the **indicative** (*sino que* **estoy** *agotado*)! Instant C1 precision.'
        ]
      },
      {
        t: 'contrast',
        h: 'One Mood Flip, Totally Different Argument',
        items: [
          { left: 'Aunque tiene experiencia, cometió un error.', leftEn: 'Even though she HAS experience (confirmed fact), she made a mistake.', right: 'Aunque tenga experiencia, debe revisar el contrato.', rightEn: 'Even if she happens to have experience (or regardless!), she should check the contract.', why: 'Indicative concedes an **established truth**; subjunctive pushes the fact aside as **hypothetical or beside the point**.' },
          { left: 'No es que sea caro, sino que no lo necesito.', leftEn: 'It is not that it is expensive, rather I do not need it.', right: 'Camina como si fuera dueño de la ciudad.', rightEn: 'He walks as if he owned the city.', why: 'Reject the false reason with **subjunctive** (*sea*), assert the true reason with **indicative** (*necesito*). And **como si** never takes present subjunctive — always **fuera/fuese**!' }
        ]
      },
      {
        t: 'table',
        h: 'C2 Independent & Reduplicative Subjunctives',
        cols: ['Pattern', 'Live Expression', 'English Feel'],
        rows: [
          ['V(subj) lo que V(subj)', { es: 'Diga lo que diga, sigo firme.', en: 'reduplicative concessive' }, 'Say what they may, I stand firm.'],
          ['V(subj) lo que V(subj)', { es: 'Cueste lo que cueste / Pase lo que pase.' }, 'Whatever it costs / No matter what happens.'],
          ['Sea como sea', { es: 'Sea como sea, mañana cerramos.' }, 'Be that as it may, we close tomorrow.'],
          ['¡Que + subj!', { es: '¡Que te vaya increíble! / ¡Que descanses!' }, 'May it go amazingly! / Sleep well!'],
          ['¡Ni que + imp. subj.!', { es: '¡Ni que fuera millonario!' }, 'As if I were a millionaire! (playful irony)']
        ]
      },
      {
        t: 'explain',
        h: 'The Fossil Future Subjunctive (-re / -iere) — Recognize, Don’t Force',
        p: [
          'Centuries ago, Spanish had a lively **future subjunctive** built from the same **ellos** preterite stem (swap *-ron* for **-re, -res, -re, -́remos, -ren**). In everyday speech, it fused into present indicative (*si viene*) or present subjunctive (*donde vayas*), so you should **never** use it at a café!',
          'Yet at C2 you spot it everywhere with a smile: in **proverbs** like *Donde **fueres**, haz lo que **vieres*** ("When in Rome..." — literally "Wherever you go, do as you see") and in **legal clauses and contracts** across Latin America like *Si **hubiere** incumplimiento...* ("Should there be a breach...") or *los daños que **ocurrieren***.'
        ]
      },
      {
        t: 'dialogue',
        h: 'An Editorial Meeting Sounding Effortlessly C1',
        setting: 'Digital magazine newsroom, Buenos Aires',
        lines: [
          { who: 'Lucía', sex: 'f', es: 'No es que no confiemos en la fuente, sino que faltan dos documentos clave.', en: 'It is not that we distrust the source, rather we are missing two key documents.', note: 'Classic C1 pivot: **no es que + confiemos** (subj.) → **sino que + faltan** (ind.).' },
          { who: 'Andrés', sex: 'm', es: 'Me pareció raro que no nos enviaran el anexo antes. Habla como si ya estuviéramos al aire.', en: 'It struck me as odd that they did not send us the attachment earlier. He talks as if we were already live.', note: 'Past gear (**me pareció raro que → enviaran**) + **como si + estuviéramos**!' },
          { who: 'Lucía', sex: 'f', es: 'Pase lo que pase, no publicamos sin verificar. Aunque tengamos que posponerlo hasta mañana.', en: 'No matter what happens, we do not publish without verifying. Even if we have to postpone until tomorrow.', note: 'Reduplicative **pase lo que pase** + concessive **aunque tengamos**.' },
          { who: 'Andrés', sex: 'm', es: 'Totalmente. ¡Que salga impecable! Y el contrato avisa: si hubiere error, se rectifica de inmediato.', en: 'Totally. May it come out spotless! And the contract warns: should there be an error, it is corrected right away.', note: 'Independent wish (**¡Que salga!**) + playful nod to legal future subjunctive (**si hubiere**).' }
        ]
      },
      {
        t: 'tip',
        kind: 'culture',
        h: 'Why Independent ¡Que + Subjunctive! Sounds So Human',
        body: 'In everyday Latin America, **¡Que + subjunctive!** drops the stiff verb *deseo/espero* and keeps pure warmth: *¡Que te mejores!* (Get well soon!), *¡Que lo disfrutes!* (Enjoy it!), *¡Que te diviertas!* (Have fun!), *¡Que Dios te bendiga!* (God bless you!). Adding *que* instantly signals a wish rather than a bossy command.'
      },
      {
        t: 'try',
        q: 'Which verb follows concordancia temporal: "Me sorprendió mucho que ellos no ___ (decir) nada en la reunión"?',
        opts: ['digan', 'dijeran', 'dirían', 'dicen'],
        a: 'dijeran',
        say: 'Me sorprendió mucho que ellos no dijeran nada en la reunión.',
        why: 'The main verb **me sorprendió** is in the **past gear** (preterite), so the subordinate subjunctive steps into imperfect subjunctive: *ellos dijeron* → **dijeran**.'
      },
      {
        t: 'try',
        q: 'Which sentence clearly treats the rain as a confirmed fact happening right now?',
        opts: [
          'Aunque llueva, vamos al concierto.',
          'Aunque llueve, vamos al concierto.',
          'Como si lloviera, vamos al concierto.',
          'Antes de que llueva, vamos al concierto.'
        ],
        a: 'Aunque llueve, vamos al concierto.',
        say: 'Aunque llueve, vamos al concierto.',
        why: '**Aunque + indicative (llueve)** reports an accepted fact ("Even though it IS raining"). Switch to **llueva** and it becomes hypothetical or dismissive ("Even if it rains").'
      },
      {
        t: 'try',
        q: 'Complete: "Me mira como si no me ___ (conocer)."',
        opts: ['conozca', 'conoce', 'conociera', 'conoció'],
        a: 'conociera',
        say: 'Me mira como si no me conociera.',
        why: '**Como si** ("as if") *always* triggers **imperfect or pluperfect subjunctive** (**conociera** / *conociese*), even when the main verb (*mira*) is present!'
      },
      {
        t: 'try',
        q: 'In the legal clause "Si hubiere retraso, se aplicará una multa," what is "hubiere"?',
        opts: [
          'A typo for hubiera',
          'A fossil future subjunctive of haber meaning "should there be"',
          'A regional Mexican slang command',
          'A present indicative form from Argentina'
        ],
        a: 'A fossil future subjunctive of haber meaning "should there be"',
        say: 'Si hubiere retraso, se aplicará una multa.',
        why: '**Hubiere** is the archaic **future subjunctive** of *haber*, preserved today in Latin American legal texts, treaties, and proverbs like *Donde fueres, haz lo que vieres*.'
      }
    ],
    vocab: [
      ['la fuente', 'source / fountain', 'f'],
      ['el anexo', 'attachment / appendix', 'm'],
      ['el incumplimiento', 'breach / noncompliance', 'm'],
      ['la multa', 'fine / penalty', 'f'],
      ['posponer', 'to postpone'],
      ['verificar', 'to verify'],
      ['agotado / agotada', 'exhausted'],
      ['sea como sea', 'be that as it may'],
      ['ni que fuera', 'as if I/it were!'],
      ['impecable', 'spotless / impeccable']
    ]
  },

  /* ==================== UNIT 7: Real Latin America — 5 Dialects (B1–B2) ==================== */
  {
    id: 'u7l1',
    unit: 'u7',
    num: '7.1',
    level: 'B1',
    mins: 9,
    title: 'Mexican Spanish: ¿mande?, ahorita, platicar & Nahuatl Roots',
    sub: 'Decode the world’s largest Spanish dialect: velvet politeness, elastic time, Aztec-rooted everyday words, and diminutive warmth.',
    sourceNote: 'Original synthesis drawing on CEFR B1 sociocultural guidelines, Real Fast Spanish, and Dreaming Spanish Mexican input traditions.',
    goals: [
      'Understand core Mexican courtesy markers like ¿mande? and affectionate diminutives.',
      'Read context accurately to interpret ahorita (now, soon, later, or polite no).',
      'Spot the Nahuatl -te / -tl heritage in everyday Mexican food and street nouns.',
      'Swap stiff textbook words for natural Mexican equivalents (platicar, popote, alberca, camión, chamba).'
    ],
    patterns: ['la3', 'la8'],
    blocks: [
      {
        t: 'explain',
        h: 'Why Mexico Anchors Latin American Spanish',
        p: [
          'With over **130 million speakers** — plus millions more across the United States — Mexican Spanish is by far the largest Spanish variety on Earth. For decades, movies, music, and dubbed TV broadcast its crisp vowels and steady consonant rhythm into every living room from Guatemala to Patagonia.',
          'Listen closely and you will hear two hallmarks immediately: **extraordinary politeness** (avoiding blunt edges with softeners and diminutives) and **playful warmth** shaped by centuries of blend between Spanish and **Nahuatl**, the language of the Aztecs.'
        ]
      },
      {
        t: 'table',
        h: 'The Everyday Mexican Survival Kit',
        cols: ['Mexican Expression', 'Meaning', 'Real-Life Usage & Tone'],
        rows: [
          [{ es: '¿mande?', en: 'pardon? / yes?' }, 'Polite "what?"', 'Used constantly with elders, waiters, and friends (never blunt *¿qué?*!).'],
          [{ es: 'ahorita', en: 'elastic "now"' }, 'Now / soon / later / never', 'Tone + context decide everything — read the speaker’s hands and smile!'],
          [{ es: 'platicar', en: 'to chat / talk' }, 'Warm conversation', 'Replaces *charlar* and often *conversar* (*Vamos a platicar*).'],
          [{ es: 'órale', en: 'alright / wow / go on' }, 'Swiss-army interjection', 'Agrees (*¡Órale, va!*), cheers on (*¡Órale!*), or shows surprise.'],
          [{ es: '¿qué onda?', en: 'what’s up?' }, 'Friendly greeting', 'Universal casual opener (*¿Qué onda, cómo andas?*).'],
          [{ es: 'chido / padre', en: 'cool / awesome' }, 'High praise', '*¡Qué padre tu viaje!* / *Está bien chido.*'],
          [{ es: '¡no manches!', en: 'no way!' }, 'Clean surprise', 'Family-friendly everyday version of stronger slang (*¡no mames!*).'],
          [{ es: 'chamba / camión', en: 'job / city bus' }, 'Street defaults', '*Ir a la chamba en camión* = commute to work by bus!']
        ]
      },
      {
        t: 'tip',
        kind: 'culture',
        h: 'Cracking the Famous Mystery of ahorita',
        body: 'In textbook Spanish, *ahora* means "now." In Mexico, bare *ahora* can sound abrupt — so speakers shrink it to **ahorita**, which covers an entire universe of time: **Ahorita llegamos** (we are pulling up in 5 minutes — or 25!), **Ahorita te lo paso** (right away), **Ahorita no, gracias** (politely: no thanks, not right now — probably never!). Pair it with *en un ratito* or *a las seis* when you need an exact clock time.'
      },
      {
        t: 'explain',
        h: 'Hearing Nahuatl Every Time You Eat',
        p: [
          'Thousands of everyday Mexican nouns come straight from **Nahuatl** endings in **-tl** (adapted in Spanish to **-te**). You already gave English **chocolate**, **tomato**, and **avocado** through Mexican Spanish — keep listening and you will spot a whole pantry:',
          '• **aguacate** (avocado, *ahuacatl*) · **jitomate** (red tomato in central Mexico — green tomatillo is *tomate*!) · **elote** (corn on the cob) · **popote** (drinking straw) · **tianguis** (open-air street market) · **cuate** (close buddy/twin) · **chamaco** (kid) · **apapachar** (to hug/comfort warmly — literally "to embrace with the soul"!).'
        ]
      },
      {
        t: 'contrast',
        h: 'Textbook / Spain vs. Everyday Mexico',
        items: [
          { bad: '¿Qué? (barked when someone calls you)', good: '¿Mande? / ¿Dime?', say: '¿Mande?', why: 'Blunt *¿qué?* sounds sharp in Mexico — **¿mande?** (or **¿cómo?** / **¿perdón?**) immediately makes you sound respectful and local.' },
          { left: 'piscina · pajita · autobús (Spain / textbook)', leftEn: 'Neutral / Peninsular words', right: 'alberca · popote · camión (Mexico)', rightEn: 'Mexican daily defaults', why: 'Remember **la8** too: across Latin America, stick to **celular, computadora, jugo, papa, lentes** — and add *alberca / popote / camión* whenever you are in Mexico!' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Lunch Break at a Street Taco Stand',
        setting: 'Colonia Roma, Ciudad de México',
        lines: [
          { who: 'Doña Carmen', sex: 'f', es: '¿Qué onda, jóvenes? ¿Qué van a querer ahorita?', en: 'Hey folks, what would you like right now?', note: 'Warm **¿qué onda?** + **ahorita** meaning "right this moment."' },
          { who: 'Luis', sex: 'm', es: '¿Mande? Ay, perdón, es que venimos platicando. ¿Me regala tres de pastor y un agua de horchata?', en: 'Pardon? Oh sorry, we were chatting. Could I have three al pastor tacos and an horchata?', note: '**¿Mande?** + **platicando** + courteous **¿me regala?** (heard in both Mexico and Colombia!).' },
          { who: 'Doña Carmen', sex: 'f', es: '¡Órale! ¿Con tantita salsa verde o de la que pica?', en: 'You got it! With a little green salsa or the spicy one?', note: '**Órale** confirms cheerfully; **tantita** softens "a little bit" with a diminutive!' },
          { who: 'Luis', sex: 'm', es: 'Poquita verde, por favor — ¡ay, qué padre huele esto!', en: 'Just a little green, please — wow, this smells awesome!', note: '**Poquita** (diminutive!) + **qué padre** (classic warm enthusiasm).' }
        ]
      },
      {
        t: 'tip',
        kind: 'hack',
        h: 'Diminutives Are Courtesy Armor, Not Size Labels',
        body: 'When a Mexican asks for **un cafecito**, **tantita sal**, or says **aquí cerquita** ("right nearby"), nothing is physically tiny! Adding **-ito / -ita** shrinks friction, turns demands into soft wishes, and signals friendliness — even *un momentito* ("just a quick sec") and *ahoritita* ("right this second... maybe").'
      },
      {
        t: 'try',
        q: 'Someone in Mexico City calls your name from across the room and you did not catch what they said. What is the most natural polite reply?',
        opts: ['¿Qué?', '¿Mande?', '¡Órale!', '¿Qué onda?'],
        a: '¿Mande?',
        say: '¿Mande?',
        why: '**¿Mande?** (literally "command me," softened over centuries) is Mexico’s signature polite "pardon? / yes?" — heard everywhere from toddlers to grandparents.'
      },
      {
        t: 'try',
        q: 'A Mexican host offers you dessert and you politely decline with "Ahorita no, gracias." What does ahorita mean here?',
        opts: [
          'Bring it in exactly two minutes',
          'Not right now (gentle refusal)',
          'I just ate it yesterday',
          'Give me a tiny slice'
        ],
        a: 'Not right now (gentle refusal)',
        say: 'Ahorita no, gracias.',
        why: '**Ahorita** is famously elastic: paired with *no, gracias*, it softens a refusal ("no thanks for now") without sounding abrupt.'
      },
      {
        t: 'try',
        q: 'Match the Mexican Spanish everyday trio: "drinking straw, swimming pool, to chat."',
        opts: [
          'pajita, alberca, charlar',
          'popote, piscina, platicar',
          'popote, alberca, platicar',
          'cuate, tianguis, apapachar'
        ],
        a: 'popote, alberca, platicar',
        say: 'popote, alberca, platicar',
        why: 'Mexico loves **popote** (Nahuatl!), **alberca** (pool — from Arabic), and **platicar** (to chat). *Pajita* and *piscina* are common in Spain and parts of South America.'
      }
    ],
    vocab: [
      ['¿mande?', 'pardon? / yes? (MX)'],
      ['ahorita', 'right now / in a bit / later (MX)'],
      ['platicar', 'to chat (MX)'],
      ['órale', 'alright / come on / wow (MX)'],
      ['la chamba', 'job / work (MX)', 'f'],
      ['el camión', 'city bus (MX) / truck (elsewhere)', 'm'],
      ['el popote', 'drinking straw (MX)', 'm'],
      ['la alberca', 'swimming pool (MX)', 'f'],
      ['el aguacate', 'avocado (MX/Pan-LatAm)', 'm'],
      ['el elote', 'corn on the cob (MX)', 'm'],
      ['el tianguis', 'open-air street market (MX)', 'm'],
      ['apapachar', 'to comfort / hug warmly (MX)']
    ]
  },

  {
    id: 'u7l2',
    unit: 'u7',
    num: '7.2',
    level: 'B1',
    mins: 9,
    title: 'Colombian & Andean Spanish: Warm usted, tinto & Quechua Gems',
    sub: 'Hear why Colombia feels famously clear and gracious, decode affectionate usted, order tinto without getting wine, and explore Quechua roots.',
    sourceNote: 'Original synthesis drawing on CEFR B1–B2 sociocultural norms, Real Fast Spanish, and Andean linguistic heritage.',
    goals: [
      'Understand affectionate usted (and su merced) across Bogotá, the Colombian Andes, and Central America.',
      'Order confidently with ¿me regala...?, tinto, qué pena, ¡hágale!, and de una.',
      'Recognize Quechua-rooted Andean everyday words: palta, choclo, guagua, cancha, nomás.',
      'Avoid hilarious Pan-LatAm false swaps (tinto = coffee vs. wine; guagua = baby vs. bus).'
    ],
    patterns: ['la4', 'la8'],
    blocks: [
      {
        t: 'explain',
        h: 'Crystal Consonants & Velvet Courtesy',
        p: [
          'Ask Latin Americans which accent feels clearest to learn, and **Bogotá and the Andean highlands** (Colombia, Peru, Ecuador, Bolivia) almost always top the list. Speakers keep every final **-s** and **-d** crisp, move at a measured musical pace, and wrap daily requests in warm courtesy.',
          'At the same time, this region stretches from lively Paisa **Medellín** (*parce, bacano, ¡hágale!*) down along the Andes into **Quechua** country — where ancient Indigenous words shape what you buy at every market.'
        ]
      },
      {
        t: 'table',
        h: 'Everyday Colombian Favorites You Will Hear Immediately',
        cols: ['Expression', 'Meaning', 'Where & How You Hear It'],
        rows: [
          [{ es: 'tinto', en: 'small black coffee' }, 'Espresso / drip black coffee', 'NEVER red wine alone in Colombia — wine is *vino tinto*!'],
          [{ es: 'parce / parcero', en: 'buddy / close friend' }, 'Warm friendship word', 'Born in Medellín, loved nationwide (*¡Quiubo, parce!*).'],
          [{ es: 'bacano / chévere', en: 'cool / awesome' }, 'Everyday enthusiasm', '*¡Qué bacano!* / *Muy chévere el plan.*'],
          [{ es: 'qué pena (con usted)', en: 'sorry / excuse me' }, 'Graceful apology', 'Softens interruptions, bumps, and requests (*Qué pena molestarlo*).'],
          [{ es: '¡hágale! / de una', en: 'go for it! / right away!' }, 'Enthusiastic green light', 'Means "yes, let us do it!" (*—¿Vamos? —¡De una, hágale!*).'],
          [{ es: 'juicioso / juicio', en: 'diligent / well-behaved' }, 'Warm send-off', 'Parents and friends say *¡Pórtese juicioso!* — be good!'],
          [{ es: 'pola', en: 'beer' }, 'Casual drink', 'Colombian classic (*¿Nos tomamos una pola?*).'],
          [{ es: '¿me regala...?', en: 'may I please have...?' }, 'Polite café order', 'Literally "gift me" — standard polite way to order (you still pay!).']
        ]
      },
      {
        t: 'explain',
        h: 'The Secret of Warm usted (and su merced)',
        p: [
          'Textbooks teach a rigid cartoon: *tú* = warm friend, *usted* = distant boss. Walk down a street in **Bogotá**, Boyacá, Medellín, or Costa Rica, and that rule flips upside down! Families, lifelong friends, romantic partners, and even pet owners speak to each other in **usted** — it carries **tenderness, intimacy, and respect all at once**: *¿Usted cómo durmió, mi amor?*',
          'In Boyacá and older Bogotá speech, you may even hear the affectionate ancestor of *usted*: **su merced** (*sumercé*, literally "your mercy"). You do not have to imitate *su merced*, just smile and feel welcomed when someone uses it!'
        ]
      },
      {
        t: 'table',
        h: 'Andean Treasures: Spanish Meets Quechua (PE · EC · BO · CL · AR)',
        cols: ['Andean Word', 'Mexico / Central Am. Twin', 'Meaning & Region'],
        rows: [
          [{ es: 'palta', en: 'Quechua origin' }, 'aguacate', 'Avocado (Peru, Bolivia, Chile, Argentina, Uruguay)'],
          [{ es: 'choclo', en: 'Quechua chuqllu' }, 'elote', 'Corn on the cob (Andes & Southern Cone)'],
          [{ es: 'guagua', en: 'Quechua wawa' }, 'bebé', 'Baby / toddler in Ecuador, Peru, Bolivia, Chile!'],
          [{ es: 'cancha', en: 'Quechua kancha' }, 'pista / campo', 'Sports court or field — used across ALL LatAm + toasted corn in Peru!'],
          [{ es: 'chompa', en: 'Andean default' }, 'suéter / chamarra', 'Sweater or jacket (PE, EC, BO, CO)'],
          [{ es: 'nomás', en: 'softener' }, 'nada más / simplemente', 'Just / go ahead (*Pase nomás*, *dos soles nomás*).']
        ]
      },
      {
        t: 'contrast',
        h: 'Two Classic Border-Crossing Surprises',
        items: [
          { left: '¿Me regala un tinto? (Bogotá)', leftEn: 'Could I please have a small black coffee?', right: 'Un vino tinto, por favor (Spain / everywhere)', rightEn: 'A glass of red wine, please.', why: 'Order *un tinto* in Bogotá expecting Malbec and you will get a piping-hot **black coffee**! Always say **vino tinto** when you want red wine in Colombia.' },
          { left: 'Qué linda la guagua (Quito / Lima)', leftEn: 'How cute the baby is!', right: 'Ahí viene la guagua (La Habana / San Juan)', rightEn: 'Here comes the city bus!', why: 'Exact same spelling, two completely unrelated origins: **Quechua *wawa*** (baby) in the Andes vs. **Caribbean** word for city bus!' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Rainy Afternoon in La Candelaria, Bogotá',
        setting: 'Small corner café in Bogotá',
        lines: [
          { who: 'Camilo', sex: 'm', es: '¡Qué pena con usted, buenas tardes! ¿Me regala dos tintos y una almojábana?', en: 'Excuse me, good afternoon! May I please have two black coffees and a cheese bread?', note: '**Qué pena** + **usted** + **¿me regala?** + **tinto** — pure Bogotá gold in one line.' },
          { who: 'Señora Marta', sex: 'f', es: '¡Con mucho gusto, sumercé! Pase nomás, siéntese que ya le llevo.', en: 'My pleasure, dear! Come right in, sit down and I will bring it over.', note: '**Con mucho gusto** (universal LatAm "you are welcome"), affectionate **sumercé**, and soft **nomás**!' },
          { who: 'Valentina', sex: 'f', es: '¡Qué bacano este lugar, parce! ¿Y después vamos al museo?', en: 'How awesome is this place, buddy! And afterwards are we heading to the museum?', note: 'Warm Paisa flavor: **bacano** + **parce**.' },
          { who: 'Camilo', sex: 'm', es: '¡De una, hágale! Primero entremos en calor con el tinto.', en: 'For sure, let us go! First let us warm up with the coffee.', note: '**¡De una, hágale!** — enthusiastic Colombian double green light.' }
        ]
      },
      {
        t: 'tip',
        kind: 'latam',
        h: 'Your Neutral Pan-LatAm Passport (la8)',
        body: 'Before sprinkling regional gems, lock in the **neutral Latin American matrix** understood cleanly from Tijuana to Tierra del Fuego: **celular** (phone), **computadora** (laptop — *computador* in CO/CL), **jugo** (juice), **papa** (potato), **durazno** (peach), **lentes** (glasses), and **apartamento / depto**. Avoid Spain-only defaults (*móvil, ordenador, zumo, patata, melocotón, gafas, piso*) in LatAm — people understand you, but local words build instant rapport.'
      },
      {
        t: 'try',
        q: 'You step into a café in Medellín and hear someone order "un tinto." What will arrive at their table?',
        opts: [
          'A glass of red wine',
          'A small cup of black coffee',
          'A bottle of dark beer',
          'Hibiscus iced tea'
        ],
        a: 'A small cup of black coffee',
        say: '¿Me regala un tinto, por favor?',
        why: 'In Colombia, **tinto** means a small black coffee! For red wine, ask for **un vino tinto** (or *una copa de vino*).'
      },
      {
        t: 'try',
        q: 'A friend from Bogotá switches to "usted" when asking how your weekend was. What is the likeliest reason?',
        opts: [
          'She is angry with you',
          'She forgot your first name',
          'In Bogotá, usted is often warm and affectionate — even among close friends and family',
          'Usted is only used in legal contracts in Colombia'
        ],
        a: 'In Bogotá, usted is often warm and affectionate — even among close friends and family',
        why: 'Across the Colombian Andes and parts of Central America, **usted** carries warmth, care, and closeness — never automatic coldness!'
      },
      {
        t: 'try',
        q: 'Which Quechua-rooted pair means "avocado" and "corn on the cob" across Peru, Bolivia, and Chile?',
        opts: [
          'aguacate and elote',
          'palta and choclo',
          'guagua and chompa',
          'cancha and popote'
        ],
        a: 'palta and choclo',
        say: 'palta y choclo',
        why: '**Palta** (avocado) and **choclo** (corn on the cob) travel all along the Andes and Southern Cone straight from Quechua!'
      }
    ],
    vocab: [
      ['el tinto', 'small black coffee (CO)', 'm'],
      ['el / la parce', 'close friend / buddy (CO)', 'mf'],
      ['bacano / chévere', 'cool / great (CO)'],
      ['qué pena', 'sorry / excuse me (CO)'],
      ['¡hágale!', 'go for it! (CO)'],
      ['de una', 'right away / definitely (CO)'],
      ['juicioso / juiciosa', 'diligent / well-behaved (CO)'],
      ['la palta', 'avocado (PE/BO/CL/AR/UY)', 'f'],
      ['el choclo', 'corn on the cob (Andes/CL/AR)', 'm'],
      ['la guagua', 'baby (Andes) / city bus (CU/PR/DR)', 'f'],
      ['la cancha', 'sports court / field (LatAm)', 'f'],
      ['nomás', 'just / simply (Andes/AR/MX)']
    ]
  },

  {
    id: 'u7l3',
    unit: 'u7',
    num: '7.3',
    level: 'B2',
    mins: 10,
    title: 'Argentina & Uruguay: voseo, sheísmo, che & lunfardo',
    sub: 'Fall in love with Rioplatense Spanish: master the surprisingly easy vos cheat sheet, hear "sh" for ll/y, and decode Italian-flavored slang.',
    sourceNote: 'Original synthesis drawing on CEFR B1–B2 dialectology, Real Fast Spanish, and FSI Rioplatense notes.',
    goals: [
      'Conjugate present-tense voseo (with zero stem changes!) and affirmative vos commands accurately.',
      'Understand sheísmo / zheísmo (ll/y → "sh") and Italian-inspired Rioplatense melody.',
      'Use che, dale, re-, and classic lunfardo words (laburo, bondi, birra, pibe, guita) in context.',
      'Know where else vos lives across Latin America (Central America, Paisa Colombia).'
    ],
    patterns: ['la2', 'la5', 'im5'],
    blocks: [
      {
        t: 'explain',
        h: 'The Tango Accent That Runs Half a Continent',
        p: [
          'Cross into **Argentina or Uruguay** and Spanish blooms with unmistakable musicality. Huge waves of Italian immigrants shaped Buenos Aires and Montevideo at the turn of the twentieth century — gifting Rioplatense Spanish a rising-and-falling melody, expressive hand gestures, and hundreds of vibrant **lunfardo** slang words.',
          'Better yet, **voseo** (*vos* instead of *tú*) is **not** a rare quirk — it is the **standard, respected everyday "you"** used by children, news anchors, doctors, novels, and presidents alike (while **ustedes** stays the plural "you all"!).'
        ]
      },
      {
        t: 'table',
        h: 'The Complete Voseo Cheat Sheet (Simpler Than tú!)',
        cols: ['Infinitive', 'tú Present', 'vos Present (-ás/-és/-ís)', 'vos Affirm. Command', 'tú Command'],
        rows: [
          ['hablar', 'hablas', { es: 'hablás', en: 'stress final!' }, { es: 'hablá', en: 'drop -r + accent' }, 'habla'],
          ['comer', 'comes', { es: 'comés' }, { es: 'comé' }, 'come'],
          ['vivir', 'vives', { es: 'vivís' }, { es: 'viví' }, 'vive'],
          ['tener', 'tienes (ie!)', { es: 'tenés', en: 'NO stem change!' }, { es: 'tené' }, 'ten'],
          ['poder', 'puedes (ue!)', { es: 'podés', en: 'NO stem change!' }, { es: '(no daily imp.)' }, '(—)'],
          ['querer', 'quieres (ie!)', { es: 'querés', en: 'NO stem change!' }, { es: 'queré' }, 'quiere'],
          ['venir', 'vienes (ie!)', { es: 'venís', en: 'NO stem change!' }, { es: 'vení', en: 'regular!' }, 'ven'],
          ['hacer / decir / poner', 'haces / dices / pones', { es: 'hacés / decís / ponés' }, { es: 'hacé / decí / poné' }, 'haz / di / pon'],
          ['ser / ir (irregulars)', 'eres / vas', { es: 'sos / vas', en: 'vos sos!' }, { es: 'sé / andá', en: 'ir → andá!' }, 'sé / ve']
        ]
      },
      {
        t: 'tip',
        kind: 'hack',
        h: 'Why voseo Is Secretly a Gift for Learners',
        body: 'In the present tense, **vos drops every stem change**: *vos podés, vos tenés, vos querés, vos dormís, vos jugás, vos pensás*! In affirmative commands, it drops **every irregular short form** except *ser → sé* and *ir → andá*: simply strip the **-r** off the infinitive and slap a tilde on the last vowel (**hablá, comé, viví, vení, decí, hacé, poné, salí**). (For *negative* commands, Rioplatense uses the standard subjunctive — *no vengas, no te preocupes* — though casual speech sometimes stresses the end too: *no hablés*.)'
      },
      {
        t: 'explain',
        h: 'Hearing sheísmo: Why calle Sounds Like "CA-she"',
        p: [
          'The signature sound of Buenos Aires and Montevideo is **sheísmo** (also called *zheísmo*): both **ll** and **y** (as a consonant) pronounce like the crisp English **"sh"** in *shoe* (or the soft French *"zh"* in *measure* among older speakers).',
          'Test it out loud right now: **yo** → *sho*, **calle** → *CA-she*, **lluvia** → *SHU-via*, **pollo** → *PO-sho*, **ayer** → *a-SHER*, **me llamo** → *me SHA-mo*. Just as in Caribbean and Chilean speech, syllable-final **-s** also softens lightly to an airy breath before consonants (*estás → ehtáh* in fast speech).'
        ]
      },
      {
        t: 'table',
        h: 'Everyday Rioplatense & lunfardo Street Dictionary',
        cols: ['Word / Expression', 'Meaning', 'Origin / Vibe'],
        rows: [
          [{ es: 'che', en: 'hey! / buddy' }, 'Attention-getter', 'Signature opener (*¡Che, mirá esto!*).'],
          [{ es: 'dale', en: 'okay / sure / let’s go' }, 'Universal yes', 'Replaces *vale* or *órale* (*—¿Vamos? —¡Dale!*).'],
          [{ es: 're- (re bueno / re lindo)', en: 'super- / really' }, 'All-purpose booster', 'Slap before adjectives or verbs: *Me re gustó.*'],
          [{ es: 'laburo / laburar', en: 'job / to work' }, 'Italian *lavoro*' , '*Arranco el laburo a las nueve.*'],
          [{ es: 'bondi', en: 'city bus' }, 'Brazilian/Italian street slang', 'Wait at the corner for the *bondi*.'],
          [{ es: 'birra / pibe / piba', en: 'beer / kid, guy, girl' }, 'Italian *birra*', '*Unas birras con los pibes.*'],
          [{ es: 'guita / chamuyo', en: 'money / smooth talk' }, 'Classic *lunfardo*', '*Chamuyar* = sweet-talk / bluff charmingly!'],
          [{ es: 'copado / bárbaro / quilombo', en: 'cool / great / chaos' }, 'Everyday emotion', '*¡Qué quilombo el tránsito hoy!* (mess/commotion).']
        ]
      },
      {
        t: 'contrast',
        h: 'Neutral tú vs. Authentic Buenos Aires vos',
        items: [
          { left: '¿Tú tienes tiempo? Ven acá.', leftEn: 'Neutral LatAm / Mexico / Caribbean', right: '¿Vos tenés tiempo? Vení acá.', rightEn: 'Argentina / Uruguay (also parts of Central Am.)', why: 'Notice **no stem change** (*tenés*), stress at the end (**tenés, vení**), and goodbye to irregular *ven*!' },
          { left: 'Tú eres increíble, dime la verdad.', leftEn: 'Standard tú', right: 'Vos sos increíble, decime la verdad.', rightEn: 'Rioplatense vos', why: 'Pronouns glue smoothly onto the end of **vos** commands: **decime** (tell me), **contame** (tell me about it), **esperame** (wait for me) — NO extra accent needed because stress already sits on *-ci / -ta / -ra*!' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Catching Up in Palermo, Buenos Aires',
        setting: 'Sidewalk café table in Palermo Soho',
        lines: [
          { who: 'Sofi', sex: 'f', es: '¡Che, qué alegría verte! ¿Cómo andás? ¿Seguís en el mismo laburo?', en: 'Hey, so glad to see you! How are you doing? Still at the same job?', note: '**Che** + **andás** + **seguís** + **laburo** — effortless Rioplatense rhythm!' },
          { who: 'Nico', sex: 'm', es: 'Todo bárbaro, por suerte. Mirá, llegué tarde porque el bondi tardó una eternidad. ¡Un quilombo la avenida!', en: 'All great, luckily. Look, I got here late because the bus took forever. The avenue was total chaos!', note: '**Bárbaro**, **mirá** (*vos* command of *mirar*), **bondi** (bus), **quilombo** (mess).' },
          { who: 'Sofi', sex: 'f', es: 'Uy, re normal a esta hora. Sentate tranquilo. ¿Querés un café o vamos directo por unas birras?', en: 'Oof, super normal at this hour. Sit down and relax. Want a coffee or straight for some beers?', note: '**Re normal**, **sentate** (from *sentarse* — notice accent shifts cleanly without a tilde!), **querés**, **birras**.' },
          { who: 'Nico', sex: 'm', es: '¡Dale! Contame cómo te fue en el viaje mientras pedimos.', en: 'Let us do it! Tell me how your trip went while we order.', note: '**Dale** + **contame** (no stem change *cuéntame → contame*!).' }
        ]
      },
      {
        t: 'tip',
        kind: 'latam',
        h: 'Where Else Does vos Live?',
        body: 'Argentina and Uruguay are the most famous homes of *voseo* — **but not the only ones!** Millions speak *vos* daily in **Costa Rica, Nicaragua, El Salvador, Honduras, Guatemala, Paraguay, eastern Bolivia**, and **Paisa Colombia (Medellín)**. Those regions generally keep crisp *ll/y* sounds (no *sheísmo*), so once you know the *vos* cheat sheet here, you unlock half a dozen countries at once!'
      },
      {
        t: 'try',
        q: 'Pick the correct present-tense voseo forms for "tú tienes / tú eres / tú puedes."',
        opts: [
          'vos tienes / vos sos / vos puedes',
          'vos tenés / vos sos / vos podés',
          'vos tenés / vos eres / vos podés',
          'vos tenís / vos sos / vos pudés'
        ],
        a: 'vos tenés / vos sos / vos podés',
        say: 'vos tenés, vos sos, vos podés',
        why: '**vos** takes final-stressed **-ás/-és/-ís** with **zero stem changes** (*tenés, podés*), and *ser* becomes the beloved irregular **sos**!'
      },
      {
        t: 'try',
        q: 'How do you say "Come here and go buy bread" as two affirmative vos commands?',
        opts: [
          'Ven acá y ve a comprar pan.',
          'Vení acá y andá a comprar pan.',
          'Vienes acá y vas a comprar pan.',
          'Vené acá y iré a comprar pan.'
        ],
        a: 'Vení acá y andá a comprar pan.',
        say: 'Vení acá y andá a comprar pan.',
        why: 'Drop **-r** and stress the last vowel (**vení**), and swap irregular *ir* for **andá** (from *andar*)!'
      },
      {
        t: 'try',
        q: 'If a porteño (Buenos Aires local) says "Sho vivo en una ca-she re tranquila cerca del shóping," which word is "yo" and which is "calle"?',
        opts: ['yo = calle, ca-she = lluvia', 'yo = sho, calle = ca-she', 'yo = che, calle = bondi', 'yo = sos, calle = laburo'],
        a: 'yo = sho, calle = ca-she',
        why: 'Classic **sheísmo**: both **y** (*yo → sho*) and **ll** (*calle → CA-she*) sound like English **"sh"** in Argentina and Uruguay!'
      },
      {
        t: 'try',
        q: 'Translate casually: "¡Dale, che! Llegué tarde al laburo porque perdí el bondi."',
        opts: [
          'Stop, friend! I got fired because I missed the plane.',
          'Alright, hey! I got to work late because I missed the bus.',
          'Watch out! I went to bed late after drinking beer.',
          'Let us eat! The money is stuck in traffic.'
        ],
        a: 'Alright, hey! I got to work late because I missed the bus.',
        say: '¡Dale, che! Llegué tarde al laburo porque perdí el bondi.',
        why: '**Dale** (alright/sure), **che** (hey!), **laburo** (work), and **bondi** (city bus) — four cornerstones of Rioplatense Spanish!'
      }
    ],
    vocab: [
      ['vos', 'you (sg., AR/UY/Central Am.)'],
      ['che', 'hey! / buddy (AR/UY)'],
      ['dale', 'okay / sure / let us go (AR/UY)'],
      ['re-', 'super- / really (AR/UY)'],
      ['el laburo', 'job / work (AR/UY)', 'm'],
      ['el bondi', 'city bus (AR/UY)', 'm'],
      ['la birra', 'beer (AR/UY)', 'f'],
      ['el / la pibe / piba', 'kid / guy / girl (AR/UY)', 'mf'],
      ['la guita', 'money (AR/UY)', 'f'],
      ['el quilombo', 'mess / chaos (AR/UY)', 'm'],
      ['bárbaro / copado', 'great / cool (AR/UY)'],
      ['el chamuyo', 'smooth talk / bluff (AR/UY)', 'm']
    ]
  },

  {
    id: 'u7l4',
    unit: 'u7',
    num: '7.4',
    level: 'B2',
    mins: 9,
    title: 'Caribbean (CU/PR/DR) & Chile: Fast Accents Decoded',
    sub: 'Stop panicking when final -s vanishes or po/cachai zips past — train your ear on Cuba, Puerto Rico, the Dominican Republic, and Chile.',
    sourceNote: 'Original synthesis drawing on CEFR B2 listening/dialectology descriptors and Real Fast Spanish ear-training principles.',
    goals: [
      'Decode Caribbean final -s aspiration, PR/DR final -r → -l, and pre-verbal questions (¿qué tú haces?).',
      'Recognize beloved Caribbean slang (guagua, pana, chin, coroto, janguear, ¿qué bolá?, ¿qué lo qué?).',
      'Catch Chilean rhythm markers (po, cachai, al tiro, fome, bacán, la micro, pololo, once) and -ái/-ís voseo.',
      'Build real-world confidence understanding fast natural Latin American speech without freezing.'
    ],
    patterns: ['la6', 'la7'],
    blocks: [
      {
        t: 'explain',
        h: 'The Two Accents That Make Learners Smile Once They Crack the Code',
        p: [
          'Ask intermediate learners which Spanish scares them most, and two coastlines win every poll: the **Caribbean** (Cuba, Puerto Rico, Dominican Republic — plus coastal Colombia & Venezuela) and **Chile**. Yet neither accent is "sloppy" or random. Both follow **clean, predictable sound rules** — once your ear sees the pattern, panic turns straight into joy.',
          'Think of it like hearing Scottish or New Orleans English for the first time: you do not need to memorize a new language, just adjust three tiny tuning knobs on your radio!'
        ]
      },
      {
        t: 'table',
        h: 'Caribbean Tuning Knobs (Cuba · Puerto Rico · Dominican Republic)',
        cols: ['Sound / Grammar Rule', 'Standard Spelling', 'What Your Ear Hears', 'Where?'],
        rows: [
          ['Final -s → soft h (or silence)', '¿Cómo estás? / dos amigos', '¿Cómo ehtáh? / doh amigo', 'CU · PR · DR (+ coast CO/VE)'],
          ['Final -r → soft l (lambdacismo)', 'puerta / amor / comer', 'puelta / amol / comel', 'PR · DR (lighter in CU)'],
          ['Drop -d- in -ado', 'cansado / comprado', 'cansao / comprao', 'Caribbean + wide LatAm!'],
          ['Pronoun BEFORE verb in questions!', { es: '¿Qué tú haces? / ¿Cómo tú estás?', en: 'Do NOT invert!' }, 'Classic Caribbean rhythm!', 'CU · PR · DR (super iconic!)']
        ]
      },
      {
        t: 'table',
        h: 'Caribbean Lexical Gems (Taíno, African & Spanglish Sparkle)',
        cols: ['Expression', 'Region', 'Meaning & Example'],
        rows: [
          [{ es: 'guagua', en: 'city bus' }, 'CU · PR · DR', 'Ride the *guagua* to work (remember: in Andes, *guagua* = baby!).'],
          [{ es: 'pana', en: 'close friend' }, 'PR · VE · EC', '*Mi pana del alma* — loyal buddy.'],
          [{ es: '¿qué bolá? / ¿qué lo qué?', en: 'what’s up?' }, 'CU / DR', 'Havana (*¿qué bolá, asere?*) vs. Santo Domingo (*¡Klk!*).'],
          [{ es: 'chin / un chin', en: 'a little bit' }, 'DR', '*Échale un chin de sal.*'],
          [{ es: 'coroto / janguear', en: 'stuff / hang out' }, 'DR·VE / PR', '*Recoge tus corotos* / *Vamos a janguear* (from English *hang out*!).'],
          [{ es: 'brutal / chavos', en: 'awesome / money' }, 'Wide / PR', '*¡Eso está brutal!* · *No tengo chavos hoy.*']
        ]
      },
      {
        t: 'explain',
        h: 'Decoding Chile: Speed, po, and Chilean voseo',
        p: [
          'Chile stretches over 4,000 kilometers between the Pacific and the Andes, cooking up a fast, playful, lovable dialect. Like the Caribbean, Chileans soften syllable-final **-s** (*más o menos → mah o menoh*) and drop **-d-** in *-ado* (*enojado → enojao*). Add one unique verb ending — **Chilean voseo**, which swaps *-as/-es* for **-ái / -ís** — and you unlock phrases heard on every Santiago corner:',
          '• **¿cachai?** ("you get it? / you know?", from English *catch*) · **¿cómo estái?** (how are you?) · **¿querís café?** (do you want coffee?) · **po** (shortened *pues* — tucked onto the end of sentences for rhythm: *¡Sí, po! ¡Ya, po!*)'
        ]
      },
      {
        t: 'table',
        h: 'Essential Chilean Survival Toolkit',
        cols: ['Chilean Word', 'Neutral LatAm Twin', 'Meaning & Street Tip'],
        rows: [
          [{ es: 'al tiro', en: 'de inmediato' }, 'de una vez / ahora mismo', 'Right away! (*¡Lo hago al tiro!*).'],
          [{ es: 'fome / bacán', en: 'aburrido / genial' }, 'boring / awesome', '*Qué fome la película, pero la música está bacán.*'],
          [{ es: 'po', en: 'pues' }, 'then / of course / filler', 'Pure Chilean melody: *¡Claro, po!*'],
          [{ es: '¿cachai?', en: '¿entiendes?' }, 'you get it? / you know?', 'Universal conversation tag.'],
          [{ es: 'pololo / polola', en: 'novio / novia' }, 'boyfriend / girlfriend', '*Voy al cine con mi polola.*'],
          [{ es: 'la micro / el carrete', en: 'el bus / la fiesta' }, 'city bus / party', 'Take *la micro* to *el carrete*!'],
          [{ es: 'tomar once', en: 'merienda / té' }, 'afternoon tea & bread', 'Chile’s beloved evening snack ritual!']
        ]
      },
      {
        t: 'contrast',
        h: 'Ear-Training Mirror: Neutral Written vs. Coastline Spoken',
        items: [
          { left: '¿Adónde vas tú? Estamos listos.', leftEn: 'Neutral / slow textbook reading', right: '¿Pa’ dónde tú vas? Ehtamo’ lihto’.', rightEn: 'Caribbean rapid cadence (same exact grammar!)', why: 'Nothing broke — *-para* shrinks to **pa’**, final **-s** breathes out softly, and **tú** stands before the verb. Context fills every letter automatically!' },
          { left: '¿Entiendes? Voy enseguida.', leftEn: 'Neutral LatAm', right: '¿Cachai, po? Voy al tiro.', rightEn: 'Classic Santiago street rhythm', why: 'Listen for the **melody and keywords** rather than chasing every single syllable — just like Dreaming Spanish teaches for natural input!' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Two Quick Stops: Old San Juan & Santiago',
        setting: 'Part 1: San Juan, Puerto Rico · Part 2: Providencia, Santiago',
        lines: [
          { who: 'Yarelis (PR)', sex: 'f', es: '¡Wepa, pana! ¿Qué tú haces por acá? ¿Vas a janguear esta noche?', en: 'Hey, buddy! What are you doing around here? Going to hang out tonight?', note: 'Pre-verbal **¿Qué tú haces?** + **pana** + **janguear** — unmistakable Puerto Rico!' },
          { who: 'Carlos (PR)', sex: 'm', es: '¡Brutal! Ahora cojo la guagua pa’ casa, me cambio y le caigo.', en: 'Awesome! Now I am grabbing the bus home, changing, and dropping by.', note: '**Guagua** (bus) + **pa’** (*para*). Note *coger* is completely neutral ("to take/catch") in PR/CU/DR and Spain — avoid it as a verb in Mexico/Argentina!' },
          { who: 'Constanza (CL)', sex: 'f', es: '¿Cómo estái? ¿Vamos a tomar once al centro o tenís carrete?', en: 'How are you? Shall we grab afternoon tea downtown or do you have a party?', note: 'Chilean **voseo** (**estái, tenís**) + **tomar once** + **carrete**!' },
          { who: 'Benjamín (CL)', sex: 'm', es: '¡Ya, po! Vamos al tiro que mi polola dijo que ese café es re bacán, nada fome.', en: 'Sure then! Let us go right away, my girlfriend said that café is super cool, not boring at all.', note: '**Ya, po**, **al tiro**, **polola**, **bacán**, **fome** — five Chilean classics in one breath!' }
        ]
      },
      {
        t: 'try',
        q: 'Which question word order is a classic signature of Cuba, Puerto Rico, and the Dominican Republic?',
        opts: [
          '¿Haces qué tú?',
          '¿Qué tú haces?',
          '¿Qué haces vos?',
          '¿Tú qué estás haciendo, po?'
        ],
        a: '¿Qué tú haces?',
        say: '¿Qué tú haces?',
        why: 'Caribbean Spanish famously keeps the **subject pronoun right before the verb** inside questions: *¿Qué tú haces?*, *¿Cómo tú estás?*, *¿Dónde tú vives?*'
      },
      {
        t: 'try',
        q: 'You hear "Me bajé de la guagua en San Juan" vs. "Cargó a la guagua en Quito." What are the two meanings?',
        opts: [
          'Both mean "city bus"',
          'Both mean "baby"',
          'San Juan: city bus · Quito: baby',
          'San Juan: baby · Quito: sweater'
        ],
        a: 'San Juan: city bus · Quito: baby',
        why: 'Geography decodes **guagua** instantly: **city bus** in Cuba/PR/DR, **baby** across the Andes (from Quechua *wawa*)!'
      },
      {
        t: 'try',
        q: 'What is a Chilean friend telling you with "No voy a esa fiesta porque es fome; mejor vamos al tiro a tomar once"?',
        opts: [
          'The party is awesome; let us go tomorrow morning',
          'The party is boring; better to go right away for afternoon tea/snack',
          'The party is expensive; let us take the bus home',
          'The party was canceled; grab your jacket'
        ],
        a: 'The party is boring; better to go right away for afternoon tea/snack',
        say: 'No voy a esa fiesta porque es fome; mejor vamos al tiro a tomar once.',
        why: '**Fome** = boring, **al tiro** = immediately/right away, and **tomar once** = Chile’s cozy afternoon tea/light meal ritual!'
      }
    ],
    vocab: [
      ['la guagua', 'city bus (CU/PR/DR) / baby (Andes)', 'f'],
      ['el / la pana', 'close friend (PR/VE/EC)', 'mf'],
      ['un chin', 'a little bit (DR)', 'm'],
      ['janguear', 'to hang out (PR)'],
      ['el coroto', 'thing / item / stuff (DR/VE)', 'm'],
      ['brutal', 'awesome / amazing'],
      ['po', 'then / filler from pues (CL)'],
      ['¿cachai?', 'you know? / got it? (CL)'],
      ['al tiro', 'immediately / right away (CL)'],
      ['fome', 'boring / dull (CL)'],
      ['bacán', 'cool / awesome (CL/PE/EC)'],
      ['el / la pololo / polola', 'boyfriend / girlfriend (CL)', 'mf']
    ]
  },

  /* ==================== UNIT 8: Advanced Syntax & Thinking in Spanish (B2–C1) ==================== */
  {
    id: 'u8l1',
    unit: 'u8',
    num: '8.1',
    level: 'B2',
    mins: 9,
    title: 'Relative Pronouns, Neuter lo & Cleft Sentences',
    sub: 'Stop writing choppy sentences: weave elegant ribbons with que, quien, el que, lo que, and cuyo, and aim emphasis with cleft structures.',
    sourceNote: 'Original synthesis drawing on StudySpanish.com, FSI Spanish Basic Course, and Instituto Cervantes B2–C1 syntax guidelines.',
    goals: [
      'Choose sharply between que, quien/quienes, el/la que, lo que, and cuyo/a/os/as.',
      'Agree cuyo with the possessed noun that follows it (never the owner!).',
      'Turn adjectives and entire clauses into crisp nouns with neuter lo (lo bueno, lo que, lo rápido que).',
      'Shift spotlight focus in Spanish using cleft sentences (Lo que..., Fue X quien...) and fronted clitics.'
    ],
    patterns: ['av1', 'av5', 'ar4'],
    blocks: [
      {
        t: 'explain',
        h: 'From Choppy Clauses to Seamless Spanish Flow',
        p: [
          'English loves short sentences glued together lazily — or even dropping *"that"* completely (*"The book I bought is great"*). **Spanish NEVER drops *que***: *El libro **que** compré es buenísimo.*',
          'At **B2**, your next leap is learning *which* connector fits after prepositions, how to talk about ownership (**cuyo**), and how **word order** — not louder voice pitch — spotlights the exact piece of information you care about most.'
        ]
      },
      {
        t: 'table',
        h: 'The Relative Pronoun Blueprint',
        cols: ['Pronoun', 'When to Use It', 'Live Example'],
        rows: [
          [{ es: 'que', en: 'default workhorse' }, 'People or things (no prep, or simple *en/con/de* for things)', { es: 'La ciudad que visitamos es hermosa.', en: 'The city (that) we visited is lovely.' }],
          [{ es: 'quien / quienes', en: 'people only' }, 'After prepositions (*con, para, por, a, de*) or non-restrictive commas', { es: 'La autora con quien hablé ayer.', en: 'The author with whom I spoke.' }],
          [{ es: 'el / la / los / las que', en: 'things OR people' }, 'After longer prepositions (*sin, entre, sobre*) — or to avoid ambiguity (also *el cual*)', { es: 'La mesa sobre la que puse el mapa.', en: 'The table on which I put the map.' }],
          [{ es: 'lo que', en: 'abstract "what"' }, 'When no specific noun exists, OR pointing back to a **whole idea**', { es: 'Llegó temprano, lo que me sorprendió.', en: 'He arrived early, which surprised me.' }],
          [{ es: 'cuyo / cuya / cuyos / cuyas', en: 'whose' }, 'Matches gender & number of the **noun AFTER it**!', { es: 'Un pintor cuyas obras adoro.', en: 'A painter whose works I adore.' }]
        ]
      },
      {
        t: 'tip',
        kind: 'trap',
        h: 'The cuyo Agreement Trap (It Looks Forward, Not Back!)',
        body: 'English speakers glance back at the owner (*la escritora* = feminine) and accidentally say *"la escritora cuya libro leí"*. Stop! **Cuyo** acts like *mi/tu/su* — it agrees **with the thing owned**, right beside it: *la escritora* **cuyo libro** *leí* (masculine singular *libro*!) and *el arquitecto* **cuyas ideas** *ganaron* (feminine plural *ideas*!). Also remember: never leave a preposition stranded at the end of a Spanish clause like *"the friend I spoke with"* — pull it forward: **el amigo con quien hablé**!'
      },
      {
        t: 'table',
        h: 'Neuter lo: Turning Qualities & Ideas Into Nouns (ar4)',
        cols: ['Pattern', 'Formula', 'Live Example & Feel'],
        rows: [
          ['lo + adj (masc. sg.)', 'the [adj] thing / part', { es: 'Lo importante es empezar.', en: 'The important thing is to start.' }],
          ['lo que + verb', 'what / that which', { es: 'No entiendo lo que dijiste.', en: 'I do not understand what you said.' }],
          ['lo + adj/adv + que', 'how [adj/adv]...', { es: 'No sabes lo rápido que pasa el tiempo.', en: 'You do not know how fast time flies!' }],
          ['lo de + noun/place', 'that matter / thing with', { es: 'Ya resolví lo de la visa.', en: 'I already sorted out the visa thing.' }],
          ['lo mío / tuyo / suyo', 'my specialty / my stuff', { es: 'La cocina no es lo mío.', en: 'Cooking is not my thing.' }]
        ]
      },
      {
        t: 'explain',
        h: 'Cleft Sentences & Topicalization: Moving the Spotlight',
        p: [
          'In English, if you want to stress *Sofía* (not Ana), you shout it: *"I saw **SOFÍA** yesterday."* In Spanish, pitch stays calm and **structure carries the drumbeat**:',
          '• **Fronted object + redundant clitic:** *A Sofía **la** vi ayer.* (Pulling the direct object to the front requires copying it with *lo/la/los/las*!)',
          '• **Pseudo-cleft (Lo que... es):** *Lo que más me gusta* **es** *el ritmo.* (What I like most is the rhythm.)',
          '• **Full cleft (Fue + X + quien/donde/cuando):** **Fue** *en Medellín* **donde** *nos conocimos.* **Fue** *Mateo* **quien** *propuso la idea.* Notice the tense of **ser** matches the main verb (*Fue... conocimos*, *Es... quiero*)!'
        ]
      },
      {
        t: 'contrast',
        h: 'Upgrade Choppy Translationese to Native Syntax',
        items: [
          { bad: 'El colega que trabajé con se mudó.', good: 'El colega con quien trabajé se mudó.', say: 'El colega con quien trabajé se mudó.', why: 'Spanish never orphans a preposition at the end of a clause. Pull **con** straight in front of **quien** (or *el que*).' },
          { bad: 'La cosa que necesito ahora es calma.', good: 'Lo que necesito ahora es calma.', say: 'Lo que necesito ahora es calma.', why: 'Native Spanish slices off clumsy *"la cosa que"* and clicks straight into sleek neuter **lo que**.' },
          { bad: 'Fue Carmen que escribió el informe.', good: 'Fue Carmen quien escribió el informe.', say: 'Fue Carmen quien escribió el informe.', why: 'With clefted people, **quien** (or **la que**) sounds far sharper and cleaner than bare *que*! Match **donde** for places and **cuando** for times.' },
          { bad: 'Este libro ya leí.', good: 'Este libro ya lo leí.', say: 'Este libro ya lo leí.', why: 'Topicalizing a direct object to the front of the sentence triggers a mandatory echo pronoun (**lo / la / los / las**).' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Architects Debating a Winning Proposal',
        setting: 'Design studio overlooking the valley, Medellín',
        lines: [
          { who: 'Elena', sex: 'f', es: 'Lo que más nos ayudó fue escuchar a los vecinos, cuyas ideas cambiaron toda la plaza.', en: 'What helped us most was listening to the neighbors, whose ideas changed the whole square.', note: 'Pseudo-cleft **lo que... fue** + forward-agreeing **cuyas ideas**!' },
          { who: 'Ramiro', sex: 'm', es: 'Totalmente. Y a la ingeniera con quien trabajamos la volvimos a contratar hoy.', en: 'Totally. And the engineer we worked with — we rehired her today.', note: '**Con quien** (prep pulled forward) + fronted object echoing **la** (*a la ingeniera... la volvimos*)!' },
          { who: 'Elena', sex: 'f', es: 'No sabes lo difícil que estuvo cuadrar el presupuesto — pero fue en abril cuando se destrabó todo.', en: 'You have no idea how hard it was to balance the budget — but it was in April when everything unlocked.', note: '**Lo difícil que** ("how hard") + cleft **fue en abril cuando**!' }
        ]
      },
      {
        t: 'try',
        q: 'Complete: "Conocí a un cineasta ___ películas se estrenan en todo el continente."',
        opts: ['cuyo', 'cuya', 'cuyos', 'cuyas'],
        a: 'cuyas',
        say: 'Conocí a un cineasta cuyas películas se estrenan en todo el continente.',
        why: '**Cuyo** agrees strictly with the **possessed noun right after it** (*películas*, feminine plural) — NOT *cineasta*!'
      },
      {
        t: 'try',
        q: 'Translate cleanly: "The woman I traveled with lives in Uruguay."',
        opts: [
          'La mujer que viajé con vive en Uruguay.',
          'La mujer con quien viajé vive en Uruguay.',
          'La mujer cuya viajé vive en Uruguay.',
          'La mujer lo que viajé vive en Uruguay.'
        ],
        a: 'La mujer con quien viajé vive en Uruguay.',
        say: 'La mujer con quien viajé vive en Uruguay.',
        why: 'Move the preposition forward before the relative pronoun for a person: **con quien** (or *con la que*). Never strand *con* at the end!'
      },
      {
        t: 'try',
        q: 'Which expression uses neuter "lo" to mean "how expensive"?',
        opts: ['el caro que', 'lo que caro', 'lo caro que', 'lo de caro'],
        a: 'lo caro que',
        say: 'No imaginas lo caro que está el alquiler.',
        why: '**lo + adjective/adverb + que** translates English *"how + adjective"*: *lo caro que está*, *lo rápido que hablas*!'
      },
      {
        t: 'try',
        q: 'Spot the missing word in this topicalized sentence: "Esas llaves ___ dejé sobre la mesa."',
        opts: ['las', 'les', 'lo', 'se'],
        a: 'las',
        say: 'Esas llaves las dejé sobre la mesa.',
        why: 'When you move a direct object (*esas llaves*, f. pl.) to the front of the sentence, Spanish requires an echo pronoun (**las**).'
      }
    ],
    vocab: [
      ['la obra', 'work of art / construction', 'f'],
      ['el / la cineasta', 'filmmaker', 'mf'],
      ['el informe', 'report', 'm'],
      ['el alquiler', 'rent (noun)', 'm'],
      ['cuadrar', 'to balance / fit together'],
      ['destrabar', 'to unlock / unstick (LatAm)'],
      ['estrenarse', 'to premiere'],
      ['cuyo / cuya', 'whose (agrees forward!)'],
      ['lo que', 'what / which (whole idea)'],
      ['lo mío', 'my thing / my forte']
    ]
  },

  {
    id: 'u8l2',
    unit: 'u8',
    num: '8.2',
    level: 'B2',
    mins: 10,
    title: 'Passive Voice, Reported Speech & Gerund (-ndo) Traps',
    sub: 'Sound unmistakably native by replacing stiff English passives with se, backshifting indirect quotes cleanly, and taming -ndo.',
    sourceNote: 'Original synthesis drawing on StudySpanish.com, FSI Spanish Basic Course, Real Fast Spanish, and CEFR B2 Plan Curricular.',
    goals: [
      'Choose confidently between passive se, ser + participle (action), and estar + participle (state).',
      'Backshift reported speech accurately across present, preterite, future, and imperative quotes.',
      'Spot every English -ing trap and replace noun/prepositional/adjectival -ndo with infinitives or que clauses.',
      'Keep -ndo strictly where it shines: ongoing/gradual actions and "how" adverbs.'
    ],
    patterns: ['av2', 'av3', 'av4'],
    blocks: [
      {
        t: 'explain',
        h: 'Three Invisible Fingerprints of English-Brain Spanish',
        p: [
          'Even fluent B2 speakers give away their first language in three tiny places: **overusing ser + participle** where Spanish prefers **se**, **forgetting to shift tenses backward** when telling someone what Ana *said*, and **slapping -ndo** everywhere English sticks *-ing*.',
          'Mastering all three in one lesson clears away years of stubborn translationese in a single afternoon!'
        ]
      },
      {
        t: 'table',
        h: 'Three Ways to Frame the Passive (and Why se Wins)',
        cols: ['Form', 'What It Highlights', 'Example', 'When Spanish Uses It'],
        rows: [
          ['**Passive se** (+ 3rd sg./pl.)', 'The action, no actor named', { es: 'Se venden casas. / Se habla español.', en: 'Houses are sold / Spanish is spoken.' }, '**Default #1** in speech, signs & ads! Verb agrees in number with the noun.'],
          ['**ser + -do** (agrees!)', 'A dynamic **event** (often + *por* actor)', { es: 'La novela fue escrita por Borges.', en: 'The novel was written by Borges.' }, 'News, history, formal writing — never casual small talk.'],
          ['**estar + -do** (agrees!)', 'The **resulting state** afterwards', { es: 'La novela está escrita en verso.', en: 'The novel is written in verse.' }, 'Descriptions of condition/status (*La puerta estaba abierta*).']
        ]
      },
      {
        t: 'table',
        h: 'Reported Speech: The Backward Gearshift (After dijo que...)',
        cols: ['Original Direct Quote', 'Reported Behind dijo que...', 'Time / Place Shift'],
        rows: [
          ['"Trabajo en Lima." (present)', { es: 'Dijo que trabajaba en Lima.', en: 'imperfect' }, 'hoy → ese día'],
          ['"Viajé / He viajado." (past)', { es: 'Dijo que había viajado.', en: 'pluperfect' }, 'ayer → el día anterior'],
          ['"Llegaré mañana." (future)', { es: 'Dijo que llegaría al día siguiente.', en: 'conditional' }, 'mañana → al día siguiente'],
          ['"¡Ven temprano!" (command)', { es: 'Me dijo que viniera temprano.', en: 'imp. subjunctive!' }, 'aquí → allí'],
          ['"¿Estás listo?" (yes/no)', { es: 'Me preguntó si estaba listo.', en: 'preguntó si!' }, 'ahora → entonces']
        ]
      },
      {
        t: 'explain',
        h: 'The Ironclad Gerund (-ndo) Law',
        p: [
          'English uses **-ing** for *four* completely different jobs (noun, after prepositions, adjective, adverb/verb). Spanish **-ndo** (*hablando, comiendo, viviendo*) does **only ONE core job: adverbial / progressive action** (*how*, *while*, or *in progress*).',
          '• **As a noun (subject or object):** use the **INFINITIVE** — **Nadar** *es buenísimo* (Swimming is great). *Me encanta* **leer** (I love reading).',
          '• **After ANY preposition (al, sin, antes de, después de, para):** use the **INFINITIVE** — *Se fue* **sin saludar** (without saying hi). **Al entrar**, *vi el cuadro* (upon entering).',
          '• **Describing a noun ("a box containing..."):** use **que + conjugated verb** — *Una caja* **que contiene** *fotos* (never *conteniendo*!).'
        ]
      },
      {
        t: 'contrast',
        h: 'Catch and Repair Every Trap Right Here',
        items: [
          { bad: 'Se vende apartamentos en este edificio.', good: 'Se venden apartamentos en este edificio.', say: 'Se venden apartamentos en este edificio.', why: 'With **passive se**, the noun (*apartamentos*) is the grammatical subject — plural noun needs plural verb **se venden**!' },
          { bad: 'La tienda fue cerrada cuando llegamos.', good: 'La tienda estaba cerrada cuando llegamos.', say: 'La tienda estaba cerrada cuando llegamos.', why: 'You saw the **resulting state** (locked shutters!), not the clerk turning the key at that exact instant → **estaba cerrada**!' },
          { bad: 'Aprendiendo español es divertido.', good: 'Aprender español es divertido.', say: 'Aprender español es divertido.', why: 'A sentence **subject** takes the **infinitive**, never *-ndo*!' },
          { bad: 'Recibí un mensaje diciendo que llegan hoy.', good: 'Recibí un mensaje que decía que llegan hoy.', say: 'Recibí un mensaje que decía que llegan hoy.', why: 'Spanish avoids *-ndo* to describe a noun like a message, letter, or law. Swap straight into **que dice / que decía**!' }
        ]
      },
      {
        t: 'tip',
        kind: 'hack',
        h: 'Where -ndo Genuinely Shines (Keep Using It Here!)',
        body: 'You DO want **-ndo** in two joyful spots: **(1)** progressives & aspect verbs — **estar / seguir / continuar / andar / ir / venir + -ndo** (*Sigo practicando*, *Va mejorando*, *Ando buscando trabajo*); **(2)** answering **"How?"** — *Entró **sonriendo*** (She walked in smiling), *Aprendí **escuchando** podcasts* (by listening).'
      },
      {
        t: 'dialogue',
        h: 'Radio Producer Debriefing an Interview',
        setting: 'Community radio studio, Montevideo',
        lines: [
          { who: 'Martina', sex: 'f', es: '¿Qué te contó el director? Me llegaron varios mensajes que decían que había cancelado.', en: 'What did the director tell you? I got several messages saying he had canceled.', note: '**Que decían** (NOT *diciendo*!) + backshifted **había cancelado**.' },
          { who: 'Federico', sex: 'm', es: 'No, al llegar me preguntó si podíamos grabar afuera, y dijo que traería los planos al día siguiente.', en: 'No, upon arriving he asked if we could record outside, and said he would bring the plans the next day.', note: '**Al llegar** (infinitive!), **preguntó si + podíamos**, and future→conditional **traería** + **al día siguiente**!' },
          { who: 'Martina', sex: 'f', es: '¡Qué alivio! Se graban las voces primero y el resto se edita el viernes. Seguir trabajando así da gusto.', en: 'What a relief! The voices get recorded first and the rest gets edited Friday. Continuing to work like this is a pleasure.', note: 'Plural **se graban** vs singular **se edita** + **seguir trabajando** (aspect + **-ndo**!).' }
        ]
      },
      {
        t: 'try',
        q: 'Which sign uses passive "se" correctly on a café window?',
        opts: [
          'Se vende empanadas calientes.',
          'Se venden empanadas calientes.',
          'Se es vendido empanadas calientes.',
          'Son vendidas empanadas aquí.'
        ],
        a: 'Se venden empanadas calientes.',
        say: 'Se venden empanadas calientes.',
        why: 'Plural subject **empanadas** pulls passive **se** into the plural verb: **Se venden**!'
      },
      {
        t: 'try',
        q: 'Turn into reported speech: Ana told me, "¡Espérame en la esquina!"',
        opts: [
          'Ana me dijo que la espero en la esquina.',
          'Ana me dijo que la esperara en la esquina.',
          'Ana me dijo que la esperaría en la esquina.',
          'Ana me preguntó si la esperaba en la esquina.'
        ],
        a: 'Ana me dijo que la esperara en la esquina.',
        say: 'Ana me dijo que la esperara en la esquina.',
        why: 'A reported **command** always shifts into the **imperfect subjunctive** behind *dijo que*: **esperara** (or *esperase*)!'
      },
      {
        t: 'try',
        q: 'Which translation of "Before leaving, I checked my notes" is natural Spanish?',
        opts: [
          'Antes de saliendo, revisé mis notas.',
          'Antes de salir, revisé mis notas.',
          'Antes salir, revisé mis notas.',
          'En saliendo, revisé mis notas.'
        ],
        a: 'Antes de salir, revisé mis notas.',
        say: 'Antes de salir, revisé mis notas.',
        why: 'After **any Spanish preposition** (*antes de, después de, sin, al, para*), use the **infinitive** — never *-ndo*!'
      },
      {
        t: 'try',
        q: 'Choose the right participle auxiliary: "When we arrived, the museum ___ already closed (locked!)."',
        opts: ['fue cerrado', 'estaba cerrado', 'se cerraba por', 'era cerrado'],
        a: 'estaba cerrado',
        say: 'Cuando llegamos, el museo ya estaba cerrado.',
        why: '**Estar + participle** paints the **resulting state** (doors locked when you walked up). **Ser + participle** spotlights the event of shutting them!'
      }
    ],
    vocab: [
      ['el alivio', 'relief', 'm'],
      ['el plano', 'blueprint / plan / shot', 'm'],
      ['la esquina', 'street corner', 'f'],
      ['el envase', 'container / package', 'm'],
      ['grabar', 'to record'],
      ['editar', 'to edit'],
      ['por (+ agente)', 'by (passive agent)'],
      ['al + infinitivo', 'upon / when doing'],
      ['seguir + -ndo', 'to keep doing'],
      ['al día siguiente', 'the next day']
    ]
  },

  {
    id: 'u8l3',
    unit: 'u8',
    num: '8.3',
    level: 'C1',
    mins: 9,
    title: 'Discourse Connectors, Everyday Fillers & the Native que',
    sub: 'Glue ideas like an essayist with sin embargo and dado que, breathe naturally with o sea and es que, and nail all four porqués.',
    sourceNote: 'Original synthesis drawing on Instituto Cervantes C1 discourse markers, Real Fast Spanish, and Dreaming Spanish natural speech analysis.',
    goals: [
      'Structure persuasive arguments with C1 connectors (sin embargo, no obstante, en cambio, dado que, si bien).',
      'Weave authentic spoken fillers and softeners (o sea, es que, fíjate, menos mal, ni modo, este...).',
      'Keep all four porqués cleanly separated (por qué, porque, el porqué, por que).',
      'Decode high-level uses of que beyond "that" (que yo sepa, ¿que no vienes?, , que).'
    ],
    patterns: ['la9', 'av6', 'av7', 'av8', 'sn10'],
    blocks: [
      {
        t: 'explain',
        h: 'The Joints Carry the Intelligence',
        p: [
          'Two speakers can know the exact same 3,000 words — yet one sounds hesitant and mechanical while the other sounds *effortlessly sharp*. The difference lies almost entirely in **discourse markers**: formal connectors that guide a reader’s mind across paragraphs, and warm spoken fillers that hold your turn while you think out loud.',
          'Spanish also packs startling elegance into one tiny syllable — **que** — and into **four ways of spelling *porque***. Clean those up and your writing and speaking jump straight into C1 territory.'
        ]
      },
      {
        t: 'table',
        h: 'C1 Discourse Connectors by Logical Job (av7)',
        cols: ['Logical Job', 'Upgrade Connectors', 'Live Example'],
        rows: [
          ['Contrast', { es: 'sin embargo · no obstante · en cambio', en: 'however · nevertheless · on the other hand' }, 'Es barato; **en cambio**, dura poco.'],
          ['Cause', { es: 'dado que · puesto que · ya que', en: 'given that · since' }, '**Dado que** llueve, grabamos adentro.'],
          ['Concession', { es: 'a pesar de que · si bien · aun cuando', en: 'despite · although (balanced)' }, '**Si bien** es difícil, vale la pena.'],
          ['Consequence', { es: 'por lo tanto · de modo que · por consiguiente', en: 'therefore · so that' }, 'Falta firma; **por lo tanto**, esperamos.'],
          ['Addition / Escalation', { es: 'además · asimismo · es más', en: 'moreover · furthermore · what is more' }, 'Es rápido; **es más**, es gratuito.']
        ]
      },
      {
        t: 'table',
        h: 'Everyday Spoken Fillers & Softeners (la9)',
        cols: ['Filler / Softener', 'What It Buys You', 'Natural Example'],
        rows: [
          [{ es: 'bueno · pues · este...', en: 'thinking-time cushion' }, 'Pause gracefully (zero English *uhhh*!)', '*Este... bueno, pues yo diría que sí.*'],
          [{ es: 'o sea', en: 'I mean / in other words' }, 'Clarifies or restarts smoothly', '*Llego tarde, o sea, tipo nueve.*'],
          [{ es: 'es que', en: 'the thing is...' }, 'Softens excuses & explanations', '*Perdón, es que había muchísimo tráfico.*'],
          [{ es: 'la verdad · de hecho', en: 'honestly · actually' }, 'Reframes with candor', '*De hecho, prefiero caminar.*'],
          [{ es: 'fíjate (que) · mira', en: 'notice / look here' }, 'Pulls listener in warmly', '*Fíjate que nunca me había fijado.*'],
          [{ es: 'menos mal · ni modo', en: 'thank goodness · oh well' }, 'Instant emotional reaction', '*Se canceló, ni modo. ¡Menos mal trajimos libro!*']
        ]
      },
      {
        t: 'table',
        h: 'The Four porqués (sn10) — Never Confuse Them Again',
        cols: ['Spelling', 'Role', 'Quick Substitution Test', 'Example'],
        rows: [
          [{ es: 'por qué', en: 'two words + accent' }, 'Question ("why?")', 'Can follow *¿...?* or indirect *preguntar*', '¿**Por qué** no vienes? / No sé **por qué**.'],
          [{ es: 'porque', en: 'one word, no accent' }, 'Answer ("because")', 'Replace with *ya que*', 'No voy **porque** estoy cansado.'],
          [{ es: 'el porqué', en: 'one word + accent (noun!)' }, '"The reason" (pl. *los porqués*)', 'Replace with *la razón / el motivo*', 'Nunca entendí **el porqué** de su enojo.'],
          [{ es: 'por que', en: 'two words, no accent' }, 'Prep. + relative / *para que*', 'Replace with *por el cual* or *para que*', 'La razón **por que** llamé. / Luchan **por que** haya paz.']
        ]
      },
      {
        t: 'explain',
        h: 'Four Native Tricks with que + Formal Register Frames (av6, av8)',
        p: [
          '• **Echo surprise (¿Que + ind.?):** *¿Que no vas a la fiesta?* (You mean you are not going?!) · **Casual "because" (, que):** *Abrígate,* **que** *hace frío.* (Put a coat on, because it is cold!) · **Boundary hedge:** **Que yo sepa**, *todavía no salió.* (As far as I know...)',
          '• **Formal nominalization & impersonal frames (av8):** Trade chatty verbs for boardroom/essay clarity — **llevar a cabo** (carry out), **poner de manifiesto** (reveal/highlight), **a raíz de** (in the wake of / as a result of), **en aras de** (for the sake of), and **cabe señalar que** / **se ruega + inf.** (it is worth noting that / kindly...).'
        ]
      },
      {
        t: 'contrast',
        h: 'One Idea, Two Registers (Casual Café vs. Published Essay)',
        items: [
          { left: 'Hicimos una encuesta porque queríamos saber más.', leftEn: 'Warm, clear everyday speech', right: 'Se llevó a cabo una encuesta, dado que se buscaba mayor precisión.', rightEn: 'Formal C1 essay / report', why: 'Swap *hacer* → **llevar a cabo**, *porque* → **dado que**, and active *we* → **passive se** when shifting upward into academic prose!' },
          { left: 'Pues sí es caro, pero igual la verdad sí sirve.', leftEn: 'Natural LatAm chat (fillers + la verdad)', right: 'Si bien resulta costoso, no obstante cumple su función con creces.', rightEn: 'Crisp C1 argument (si bien + no obstante)', why: 'Never drag *no obstante* into a taco stand or *este... o sea* into a legal brief — mastery means switching gears cleanly!' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Debating Remote Work Over Coffee',
        setting: 'Rooftop café in Guadalajara',
        lines: [
          { who: 'Karla', sex: 'f', es: 'Mira, fíjate que a mí sí me encanta trabajar desde casa. Sin embargo, extraño platicar en persona.', en: 'Look, notice that I really love working from home. However, I miss chatting in person.', note: 'Warm opener **mira, fíjate que** paired effortlessly with sharp **sin embargo**!' },
          { who: 'Jorge', sex: 'm', es: 'O sea, es que ahorras dos horas en el tráfico, ¿no? De hecho, por lo tanto rindes más.', en: 'I mean, the thing is you save two hours in traffic, right? Actually, therefore you perform better.', note: '**O sea**, **es que**, **de hecho** + logical connector **por lo tanto**.' },
          { who: 'Karla', sex: 'f', es: '¡Menos mal que este año probaron el horario híbrido! Y bueno, si no renuevan el acuerdo, ni modo.', en: 'Thank goodness they tried the hybrid schedule this year! And well, if they do not renew the deal, oh well.', note: '**Menos mal** + **ni modo** — peak everyday Latin American warmth.' }
        ]
      },
      {
        t: 'tip',
        kind: 'latam',
        h: 'Replace English "uhhh" Today with One Syllable',
        body: 'The next time you pause mid-sentence in Spanish, kill English *"um..."* and drop **este...** (Mexico, Colombia, Central Am., Andes) or **o sea...** ("I mean..."). Your brain gets the exact same two seconds to fetch the right verb, while your entire accent instantly stays inside Spanish rhythm!'
      },
      {
        t: 'try',
        q: 'Which connector signals a balanced concession ("although / while it is true that")?',
        opts: ['por consiguiente', 'si bien', 'en cambio', 'puesto que'],
        a: 'si bien',
        say: 'Si bien tiene ventajas, también exige disciplina.',
        why: '**Si bien** introduces a polite concession ("while it is true that / although") — a favorite in journalism and essays alongside *a pesar de que* and *aun cuando*!'
      },
      {
        t: 'try',
        q: 'Pick the sentence where "porqué" (one word, accented) is spelled correctly.',
        opts: [
          '¿Porqué no viniste ayer?',
          'No vine porqué estaba enfermo.',
          'Nunca nos explicó el porqué de su decisión.',
          'La razón porqué llamé es urgente.'
        ],
        a: 'Nunca nos explicó el porqué de su decisión.',
        say: 'Nunca nos explicó el porqué de su decisión.',
        why: '**El porqué** is a masculine noun meaning **"the reason"** (always wears an article/modifier, plural *los porqués*)!'
      },
      {
        t: 'try',
        q: 'Your friend sighs after missing the last bus and laughs: "¡Ni modo, caminemos!" What does "ni modo" convey?',
        opts: [
          'I refuse to walk',
          'Oh well / nothing we can do about it',
          'Thank goodness!',
          'In other words'
        ],
        a: 'Oh well / nothing we can do about it',
        say: '¡Ni modo, caminemos!',
        why: '**Ni modo** is Mexico and LatAm’s iconic shrug: *"oh well, what can you do!"* (Compare **menos mal** = "thank goodness!")'
      },
      {
        t: 'try',
        q: 'Which formal expression means "to carry out / execute" a study or project?',
        opts: ['a raíz de', 'en aras de', 'llevar a cabo', 'que yo sepa'],
        a: 'llevar a cabo',
        say: 'Llevaron a cabo un estudio exhaustivo.',
        why: '**Llevar a cabo** is the C1 gold-standard frame for conducting research, reforms, or plans — cleaner and more formal than bare *hacer*!'
      }
    ],
    vocab: [
      ['sin embargo / no obstante', 'however / nevertheless'],
      ['en cambio', 'on the other hand / by contrast'],
      ['dado que / puesto que', 'given that / since'],
      ['si bien', 'although / while it is true'],
      ['por lo tanto', 'therefore'],
      ['o sea', 'I mean / in other words'],
      ['es que', 'the thing is...'],
      ['ni modo', 'oh well / nothing to do about it'],
      ['menos mal', 'thank goodness'],
      ['a raíz de', 'in the wake of / as a result of']
    ]
  },

  {
    id: 'u8l4',
    unit: 'u8',
    num: '8.4',
    level: 'B2',
    mins: 10,
    title: 'pero vs sino, Verbs of Becoming, Fixed Preps & Killing Calques',
    sub: 'Sweep out the last subtle English echoes: master sino/sino que, six ways to "become," preposition-locked verbs, and Spanglish traps.',
    sourceNote: 'Original synthesis drawing on StudySpanish.com, Real Fast Spanish, FSI Spanish Basic Course, and CEFR B2 error-analysis corpora.',
    goals: [
      'Separate pero (adds contrast), sino (replaces negated noun/adj), and sino que (replaces negated verb).',
      'Pick the exact Spanish verb of becoming (ponerse, volverse, hacerse, convertirse en, llegar a ser, quedarse).',
      'Fuse high-frequency verbs with their true Spanish prepositions (soñar con, volver a, dejar de, depender de).',
      'Drop classic English calques (buscar por, hacer sentido, tener un buen tiempo, realizar vs darse cuenta de).'
    ],
    patterns: ['pp6', 'pp7', 'pp8', 'pp9', 'pp10', 'av10'],
    blocks: [
      {
        t: 'explain',
        h: 'The Precision Polish That Separates Good From Native',
        p: [
          'Every language has tiny pressure points where English quietly hijacks Spanish word-for-word. Fix the **four precision families** in this lesson — **pero/sino**, **six verbs of becoming**, **fixed verb prepositions**, and **English calques** — and native speakers will immediately pause and ask where you grew up speaking Spanish.'
        ]
      },
      {
        t: 'contrast',
        h: 'Three Ways to Say "But": Contrast vs. Replacement (pp6)',
        items: [
          { left: 'Quiero ir, pero no tengo tiempo.', leftEn: 'I want to go, BUT I have no time.', right: 'No quiero té, sino café.', rightEn: 'I do not want tea, BUT RATHER coffee.', why: '**Pero** adds a contrast without erasing the first half. **Sino** requires a **negative** before it and **replaces** a noun, adjective, or phrase (*not X, rather Y*)!' },
          { bad: 'No solo estudia español, sino trabaja también.', good: 'No solo estudia español, sino que también trabaja.', say: 'No solo estudia español, sino que también trabaja.', why: 'When a **conjugated verb** follows *sino*, you must insert **que** → **sino que**! (*No solo X, sino que Y* is a killer B2–C1 frame.)' }
        ]
      },
      {
        t: 'table',
        h: 'The Six Verbs of Becoming (pp7) — Match the Speed & Effort',
        cols: ['Verb', 'Type of Change', 'Classic Trigger Words', 'Example'],
        rows: [
          [{ es: 'ponerse', en: 'sudden / temp' }, 'Mood, color, physical state', 'nervioso, rojo, triste, enfermo', 'Se **puso** feliz al verte.'],
          [{ es: 'volverse', en: 'involuntary / lasting' }, 'Personality shift or dramatic turn', 'loco, desconfiado, insoportable', 'El tráfico se **volvió** imposible.'],
          [{ es: 'hacerse', en: 'chosen effort / role' }, 'Career, ideology, time, weather', 'médico, amigo, tarde, de noche', 'Se **hizo** de noche rápido.'],
          [{ es: 'convertirse en', en: 'deep transformation' }, 'Turns into a **noun**!', 'en un clásico, en éxito, en agua', 'Se **convirtió en** leyenda.'],
          [{ es: 'llegar a ser', en: 'long climb' }, 'Gradual rise / achievement', 'director, presidente, famoso', '**Llegó a ser** maestra jefe.'],
          [{ es: 'quedarse', en: 'aftermath / left state' }, 'Condition left behind after event', 'callado, sorprendido, ciego, sin luz', 'Se **quedó** sin palabras.']
        ]
      },
      {
        t: 'table',
        h: 'Fixed Preposition Verbs: Memorize Them Fused Together (pp8, pp9)',
        cols: ['Chunk (Verb + Prep)', 'English', 'Chunk (Action & Aspect)', 'English'],
        rows: [
          [{ es: 'soñar con', en: 'Anoche soñé contigo.' }, 'dream about', { es: 'atreverse a', en: 'No me atrevo a saltar.' }, 'dare to'],
          [{ es: 'pensar en / de', en: 'en = about; de = opinion' }, 'think about / of', { es: 'negarse a', en: 'Se negó a firmar.' }, 'refuse to'],
          [{ es: 'depender de', en: 'Depende de ti.' }, 'depend on', { es: 'dejar de + inf.', en: 'Dejó de llover.' }, 'stop / quit doing'],
          [{ es: 'acordarse de / olvidarse de', en: 'No me acuerdo de él.' }, 'remember / forget', { es: 'volver a + inf.', en: 'Volví a leerlo.' }, 'do AGAIN!'],
          [{ es: 'fijarse en / contar con', en: 'Cuenta conmigo.' }, 'notice / count on', { es: 'tardar en / acabar por', en: 'Tardó en llegar.' }, 'take time / end up']
        ]
      },
      {
        t: 'explain',
        h: 'Verbs English Collapses Into One (pp10)',
        p: [
          '• **Ask:** **pedir** (ask *for* / order a coffee or favor) vs. **preguntar** (ask a *question*).',
          '• **Take / bring:** **traer** (bring *toward* where I am now) vs. **llevar** (take *away* from here — also wear, carry, or spend time!) vs. **tomar** (drink, catch a bus, take a photo/class).',
          '• **Return:** **devolver** (give/send an *object* back) vs. **volver / regresar** (go/come *yourself* back). *Te devuelvo el libro cuando vuelva.*'
        ]
      },
      {
        t: 'contrast',
        h: 'Kill Six Classic English Calques Today (av10)',
        items: [
          { bad: 'Busco por mis llaves y espero por el bus.', good: 'Busco mis llaves y espero el bus.', say: 'Busco mis llaves y espero el bus.', why: '**Buscar** ("look for"), **esperar** ("wait for"), and **pedir** ("ask for") *already contain "for"* inside the verb — drop **por**!' },
          { bad: 'Eso hace sentido; tuve un buen tiempo.', good: 'Eso tiene sentido; la pasé muy bien.', say: 'Eso tiene sentido; la pasé muy bien.', why: 'Spanish **has** sense (*tener sentido*), never makes it; and you **pass** time well (**la pasé muy bien** — *lo pasé* in Spain/parts of South America)!' },
          { bad: 'Me moví a Quito y me realicé que es hermoso.', good: 'Me mudé a Quito y me di cuenta de que es hermoso.', say: 'Me mudé a Quito y me di cuenta de que es hermoso.', why: 'Relocating house is **mudarse** (never *moverse*, which means wiggle your body!). And *"realized"* is **darse cuenta de**!' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Catching Up on a Phone Call to Quito',
        setting: 'Evening call between two old college friends',
        lines: [
          { who: 'Daniela', sex: 'f', es: '¿Cómo te fue en la mudanza? ¡Casi me olvido de preguntarte!', en: 'How did the move go? I almost forgot to ask you!', note: '**Olvidarse de** + **preguntar** (asking a question, not *pedir*!).' },
          { who: 'Esteban', sex: 'm', es: 'Al principio me puse súper nervioso, pero no solo sobreviví, sino que la pasé increíble.', en: 'At first I got super nervous, but not only did I survive, I had an amazing time.', note: '**Ponerse** (sudden mood!) + **no solo... sino que** (conjugated verb follows!) + **la pasé increíble**!' },
          { who: 'Daniela', sex: 'f', es: '¡Qué alegría! Anoche soñé con nuestro viejo barrio. Cuando vuelvas a visitar, me traes café.', en: 'So glad! Last night I dreamed about our old neighborhood. When you come back to visit, bring me coffee.', note: '**Soñar con** + **volver a** (do again!) + **traer** (toward the speaker!).' }
        ]
      },
      {
        t: 'tip',
        kind: 'trap',
        h: 'The Realizar Illusion (Catch It Forever!)',
        body: 'In English, *realize* means "suddenly understand." In Spanish, **realizar** means **"to carry out / accomplish"** (*realizar un sueño, realizar un proyecto*). Whenever a lightbulb turns on in your head, reach exclusively for **darse cuenta de (que)** — *De pronto me di cuenta de que tenía razón*!'
      },
      {
        t: 'try',
        q: 'Complete: "No solo canta bien, ___ también toca el charango."',
        opts: ['pero', 'sino', 'sino que', 'aunque'],
        a: 'sino que',
        say: 'No solo canta bien, sino que también toca el charango.',
        why: 'Because a **conjugated verb** (*toca*) follows the negated first clause (*no solo canta*), Spanish demands **sino que**!'
      },
      {
        t: 'try',
        q: 'Which verb of becoming fits: "After years of discipline, she eventually became hospital director"?',
        opts: ['se puso', 'se quedó', 'llegó a ser', 'se volvió'],
        a: 'llegó a ser',
        say: 'Después de años de disciplina, llegó a ser directora del hospital.',
        why: '**Llegar a ser** captures a **long, hard-earned climb** toward a prestigious role (*became director / famous / president*)!'
      },
      {
        t: 'try',
        q: 'Choose the natural preposition pair: "I dreamed ___ my town and I want to watch that movie ___ (again)."',
        opts: [
          'soñé de / volver de ver',
          'soñé con / volver a ver',
          'soñé sobre / mirar otra',
          'soñé en / volver en ver'
        ],
        a: 'soñé con / volver a ver',
        say: 'Soñé con mi pueblo y quiero volver a ver esa película.',
        why: 'Spanish dreams **with** (**soñar con**) and repeats actions with **volver a + infinitive**!'
      },
      {
        t: 'try',
        q: 'Which sentence has ZERO English calques?',
        opts: [
          'Estoy buscando por mi pasaporte; eso hace sentido.',
          'Me moví a Perú y realicé que amo el ceviche.',
          'Estoy esperando el tren; ayer la pasé muy bien.',
          'Pedí por un jugo y pregunté el baño.'
        ],
        a: 'Estoy esperando el tren; ayer la pasé muy bien.',
        say: 'Estoy esperando el tren; ayer la pasé muy bien.',
        why: 'No *por* after *esperar*, and **la pasé muy bien** nails natural LatAm phrasing! Every other choice carries a textbook English calque (*buscar por, hace sentido, me moví, realicé, pedí por*).'
      }
    ],
    vocab: [
      ['la mudanza', 'moving house (relocation)', 'f'],
      ['darse cuenta de', 'to realize'],
      ['tener sentido', 'to make sense'],
      ['pasarla bien', 'to have a good time (LatAm)'],
      ['mudarse', 'to move house'],
      ['devolver', 'to return (an item)'],
      ['sino / sino que', 'but rather (after negative)'],
      ['ponerse', 'to become (mood/temp)'],
      ['volver a + inf.', 'to do again'],
      ['dejar de + inf.', 'to stop doing'],
      ['soñar con', 'to dream about'],
      ['contar con', 'to count on']
    ]
  },

  /* ==================== UNIT 9: Near-Native Mastery & Literature (C1–C2) ==================== */
  {
    id: 'u9l1',
    unit: 'u9',
    num: '9.1',
    level: 'C2',
    mins: 10,
    title: 'Register, Diplomacy, Irony & C2 Hedging',
    sub: 'Disagree warmly without sounding blunt: master diría que, cabría pensar, distar mucho de, idioms, augmentatives, and advanced false friends.',
    sourceNote: 'Original synthesis drawing on Instituto Cervantes C2 Plan Curricular, FSI rhetorical modules, and contemporary Latin American editorial prose.',
    goals: [
      'Soften strong claims with C2 hedges (diría que, cabría pensar, distar mucho de, huelga decir, en última instancia).',
      'Spot and wield expressive Latin American idioms and -azo/-ote/-ón/-ucho suffixes for humor, warmth, or irony.',
      'Defuse high-level B2–C2 false friends (eventualmente, sensible, pretender, decepción, soportar, asistir).',
      'Calibrate register seamlessly across boardrooms, essays, and playful sarcasm.'
    ],
    patterns: ['av12', 'av9', 'cg9', 'dim2'],
    blocks: [
      {
        t: 'explain',
        h: 'The Velvet Glove of C2 Spanish',
        p: [
          'Anyone can shout *"¡Eso está mal!"*. At **C2**, real power sounds calm, measured, and surgical. Spanish intellectual and diplomatic culture loves **hedging** (softening bluntness with the conditional), **litotes** (stating something firmly through understatement, like *no deja de ser curioso*), and **nuanced irony** that lands with a half-smile.',
          'Think of this lesson as your toolkit for sounding brilliant in a meeting, writing a column worthy of *El País* or *Gatopardo*, and catching jokes hidden behind a single suffix!'
        ]
      },
      {
        t: 'table',
        h: 'The C2 Diplomacy & Hedging Toolkit (av12)',
        cols: ['Expression', 'Exact Nuance', 'Polished Example'],
        rows: [
          [{ es: 'diría que / cabría pensar', en: 'courtesy conditional' }, 'I would say / one might suppose', 'Cabría pensar que hubo un malentendido.'],
          [{ es: 'bien podría ser', en: 'measured plausibility' }, 'It could very well be', 'Bien podría ser un ajuste temporal.'],
          [{ es: 'dista mucho de', en: 'elegant negation' }, 'Is far from (being)', 'El plan dista mucho de ser definitivo.'],
          [{ es: 'no dejar de + inf.', en: 'litotes (emphasis!)' }, 'Is nonetheless / cannot help being', 'No deja de sorprender su rapidez.'],
          [{ es: 'lejos de + inf.', en: 'contrary pivot' }, 'Far from (doing X)', 'Lejos de resolverlo, agravó el problema.'],
          [{ es: 'huelga decir que', en: 'refined "obviously"' }, 'Needless to say', 'Huelga decir que contamos contigo.'],
          [{ es: 'a decir verdad', en: 'gentle candor' }, 'To tell the truth', 'A decir verdad, esperaba otro enfoque.'],
          [{ es: 'en última instancia', en: 'big-picture closer' }, 'Ultimately / in the end', 'En última instancia, decide el equipo.']
        ]
      },
      {
        t: 'contrast',
        h: 'Blunt B1 Statement vs. Diplomatic C2 Polish',
        items: [
          { left: 'Es obvio que tu plan no está listo.', leftEn: 'Direct (risks ruffling feathers)', right: 'Huelga decir que la propuesta dista mucho de estar cerrada.', rightEn: 'Firm yet effortlessly diplomatic', why: '**Huelga decir** ("it goes without saying" — note *holgar* = be unnecessary!) + **dista mucho de** deliver the exact same verdict with zero aggression.' },
          { left: 'Creo que nos equivocamos un poco.', leftEn: 'Plain honest statement', right: 'A decir verdad, cabría pensar que pasamos por alto un detalle.', rightEn: 'Executive / editorial elegance', why: '**Cabría pensar** (*caber* in conditional!) lowers the ego in the room and invites collaboration immediately.' }
        ]
      },
      {
        t: 'table',
        h: 'Warmth, Punch & Irony: Idioms (av9) & Suffixes (dim2)',
        cols: ['Idiom or Suffix', 'Literal Image', 'True Everyday Meaning'],
        rows: [
          [{ es: 'tomar el pelo', en: 'pull the hair' }, 'Playful teasing', 'To pull someone’s leg (*¡Me tomas el pelo!*).'],
          [{ es: 'meter la pata', en: 'stick the paw in' }, 'Social blunder', 'To put your foot in your mouth.'],
          [{ es: 'no tener pelos en la lengua', en: 'no hair on the tongue' }, 'Fearless honesty', 'To not mince words / tell it straight.'],
          [{ es: 'dar en el clavo', en: 'hit the nail' }, 'Bullseye insight', 'To hit the nail on the head.'],
          [{ es: '-azo / -ote / -ón', en: 'augmentatives' }, 'Big, epic, warm, or impact', '*¡Qué golazo!* · *Un abrazote* · *Un caserón*.'],
          [{ es: '-ucho / -ucha', en: 'pejorative' }, 'Cheap, shabby, disdainful', '*Un cuartucho oscuro* · *Un medicucho*.']
        ]
      },
      {
        t: 'explain',
        h: 'Advanced False Friends That Sneak Into C1 Rooms (cg9)',
        p: [
          'By B2 you already defeated *embarazada* and *éxito*. Now watch the **formal Latin cousins** that quietly flip meaning in boardrooms and essays:',
          '• **eventualmente** = possibly / occasionally (for *"eventually"*, say **al final / finalmente / con el tiempo**) · **sensible** = emotionally sensitive (for *"sensible"*, say **sensato / razonable**) · **pretender** = intend / claim / aim to (for *"pretend"*, say **fingir**!) · **decepción** = disappointment (for *"deception"*, say **engaño**) · **soportar** = tolerate / endure / physically hold up (for *"support emotionally"*, say **apoyar**!) · **asistir a** = attend (for *"assist"*, say **ayudar / atender**!).'
        ]
      },
      {
        t: 'dialogue',
        h: 'A Diplomatic Design Review in Panama City',
        setting: 'Architecture & software review meeting',
        lines: [
          { who: 'Gabriela', sex: 'f', es: 'A decir verdad, diría que diste en el clavo con la navegación; no deja de verse limpísima.', en: 'To tell the truth, I would say you hit the nail on the head with navigation; it really does look super clean.', note: '**A decir verdad** + **diría que** + **dar en el clavo** + litotes **no deja de**!' },
          { who: 'Héctor', sex: 'm', es: 'Gracias. Sé que no tienes pelos en la lengua — ¿qué cambiarías?', en: 'Thanks. I know you do not mince words — what would you change?', note: '**No tener pelos en la lengua** invites honest critique warmly.' },
          { who: 'Gabriela', sex: 'f', es: 'Huelga decir que avanzamos un montón, aunque la versión móvil dista mucho de estar lista. Lejos de lanzarla hoy, cabría probarla una semana más.', en: 'Needless to say we moved forward a ton, though the mobile version is far from ready. Far from launching it today, it would make sense to test it one more week.', note: 'C2 quartet: **huelga decir, dista mucho de, lejos de, cabría + inf.**!' },
          { who: 'Héctor', sex: 'm', es: 'Sensato. Qué decepción posponerla, pero al final será un golazo.', en: 'Sensible. What a disappointment to postpone it, but eventually it will be a stunner.', note: 'Clean false-friend mastery: **sensato** (not *sensible*), **decepción** (disappointment), **al final** (not *eventualmente*), and **golazo** (-azo = huge win!)!' }
        ]
      },
      {
        t: 'tip',
        kind: 'culture',
        h: 'Reading the Eyebrow Behind Spanish Irony',
        body: 'In Latin America, **exaggerated warmth** does double duty as deadpan irony! **¡Qué detallazo!** can mean *"What an incredible gesture!"* — or *"Wow, thanks for nothing"* if someone brings one cold napkin. Likewise, shrinking a nightmare task with a diminutive (**es un trabajito nomás**) turns stress into shared comedy.'
      },
      {
        t: 'try',
        q: 'Which C2 phrasing diplomatically says "The report is far from finished"?',
        opts: [
          'El informe no está terminado, ya.',
          'El informe dista mucho de estar terminado.',
          'El informe deja de estar terminado.',
          'El informe eventualmente está terminado.'
        ],
        a: 'El informe dista mucho de estar terminado.',
        say: 'El informe dista mucho de estar terminado.',
        why: '**Distar mucho de + infinitive/noun** is a crisp, dignified C2 understatement for *"to be far from..."*'
      },
      {
        t: 'try',
        q: 'Spot the FALSE-FRIEND error in: "She is very sensible, so she eventually pretended to agree."',
        opts: [
          'sensata / al final / fingió estar de acuerdo',
          'sensible / eventualmente / pretendió estar de acuerdo',
          'sensata / eventualmente / fingió estar de acuerdo',
          'sensible / al final / engañó estar de acuerdo'
        ],
        a: 'sensata / al final / fingió estar de acuerdo',
        say: 'Es muy sensata, así que al final fingió estar de acuerdo.',
        why: '**Sensato** = reasonable (*sensible* = sensitive); **al final / finalmente** = eventually (*eventualmente* = occasionally/possibly); **fingir** = pretend (*pretender* = intend/claim)!'
      },
      {
        t: 'try',
        q: 'What vibe does the suffix -ucho add to "cuarto → cuartucho" and "papel → papelucho"?',
        opts: [
          'Affectionate and tiny',
          'Grand, impressive, epic',
          'Shabby, cheap, or contemptuous',
          'Neutral plural'
        ],
        a: 'Shabby, cheap, or contemptuous',
        say: 'Nos dieron un cuartucho sin ventana.',
        why: '**-ucho / -ucha** is pejorative (dingy, low-quality), whereas **-azo** highlights size/impact (*golazo, amigazo*) and **-ote** adds big warmth (*abrazote*)!'
      },
      {
        t: 'try',
        q: 'Someone praises your blunt colleague: "Ella no tiene pelos en la lengua." What does that mean?',
        opts: [
          'She speaks very softly and shyly',
          'She pulls everyone’s leg constantly',
          'She speaks directly and does not mince words',
          'She makes clumsy mistakes'
        ],
        a: 'She speaks directly and does not mince words',
        say: 'Ella no tiene pelos en la lengua.',
        why: '**No tener pelos en la lengua** means saying exactly what you think without sugarcoating!'
      }
    ],
    vocab: [
      ['huelga decir', 'needless to say'],
      ['distar mucho de', 'to be far from'],
      ['cabría pensar', 'one might reasonably suppose'],
      ['en última instancia', 'ultimately / in the end'],
      ['a decir verdad', 'to tell the truth'],
      ['sensato / sensata', 'sensible / reasonable'],
      ['fingir', 'to pretend / fake'],
      ['el engaño', 'deception / trick', 'm'],
      ['el golazo', 'stunning goal / big win', 'm'],
      ['el cuartucho', 'dingy little room', 'm']
    ]
  },

  {
    id: 'u9l2',
    unit: 'u9',
    num: '9.2',
    level: 'C2',
    mins: 10,
    title: 'Subtle C2 Lexical Nuances & Meaning-Flipping Pairs',
    sub: 'Master microscopic pairs dictionaries blur: hallar/encontrar, aguardar/esperar, sentir/sentirse, el/la gender twins, and moved adjectives.',
    sourceNote: 'Original synthesis drawing on Instituto Cervantes C2 lexical precision descriptors and classic Latin American prose usage.',
    goals: [
      'Choose sharply between everyday vs. literary synonyms (encontrar/hallar, esperar/aguardar, mirar/ver/observar).',
      'Apply the 1-second sentir vs. sentirse test (direct noun vs. emotional/physical state).',
      'Decode nouns that completely change meaning with el vs. la (and keep common-gender nouns invariant).',
      'Shift adjectives before or after the noun on purpose (viejo, gran, nuevo, pobre, cierto) and clarify su cleanly.'
    ],
    patterns: ['av11', 'gn7', 'gn8', 'ad4', 'ad8'],
    blocks: [
      {
        t: 'explain',
        h: 'Where Near-Native Mastery Really Lives',
        p: [
          'B2 grammar gets every message across. **C2 vocabulary** hits the *exact shade of light*. Dictionaries lazily list *encontrar = hallar* or *esperar = aguardar*, yet native ears feel the temperature difference immediately — just like English *find vs. discover* or *wait vs. await*.',
          'Add Spanish’s famous **article-flipping nouns** (*el orden* vs. *la orden*) and **movable adjectives** (*viejo amigo* vs. *amigo viejo*), and one tiny switch turns a flat sentence into precision cinema!'
        ]
      },
      {
        t: 'table',
        h: 'Core C2 Synonym & Register Pairs (av11)',
        cols: ['Everyday Default', 'Elevated / Specific Twin', 'Subtle Difference', 'Live Contrast'],
        rows: [
          [{ es: 'encontrar', en: 'daily find' }, { es: 'hallar', en: 'formal / literary' }, 'Lost keys vs. research discovery or poetry', 'Encontré mis llaves · Hallaron un patrón.'],
          [{ es: 'esperar', en: 'wait / hope' }, { es: 'aguardar', en: 'expectant suspense' }, 'Waiting for the bus vs. awaiting a verdict', 'Espero el bus · La sala aguarda el fallo.'],
          [{ es: 'sentir + noun', en: 'feel a thing' }, { es: 'sentirse + adj/adv', en: 'feel a state' }, 'Direct object vs. condition!', 'Siento frío / pena · Me siento listo / bien.'],
          [{ es: 'ver', en: 'perceive' }, { es: 'mirar / observar', en: 'aim eyes / study' }, 'See unintentionally · aim · examine closely', 'Vi un pájaro · Miré el cielo · Observé la grieta.'],
          [{ es: 'llevar / traer', en: 'away / toward' }, { es: 'tomar', en: 'consume / board' }, 'Compass arrow around the speaker!', 'Te llevo al aeropuerto · Tráeme agua.'],
          [{ es: 'quedar', en: 'location / agree' }, { es: 'quedarse', en: 'stay / remain' }, 'LatAm "is located" vs. "stay put"!', 'El museo queda cerca · Me quedo aquí.']
        ]
      },
      {
        t: 'table',
        h: 'Same Spelling, Different Gender, Different Word (gn7 & gn8)',
        cols: ['el (Masculine)', 'la (Feminine)', 'Common-Gender Note (gn8)'],
        rows: [
          [{ es: 'el capital', en: 'money / investment funds' }, { es: 'la capital', en: 'capital city (Bogotá, Lima)' }, 'Never alter *-ista* endings: *el/la artista*'],
          [{ es: 'el orden', en: 'tidiness / sequence' }, { es: 'la orden', en: 'command / meal order (¡A la orden!)' }, 'Never alter *-nte*: *el/la estudiante, cantante*'],
          [{ es: 'el coma', en: 'medical coma' }, { es: 'la coma', en: 'comma punctuation (,)' }, 'Keep *piloto, testigo, modelo, joven* fixed!'],
          [{ es: 'el corte', en: 'cut / haircut / style' }, { es: 'la corte', en: 'royal or supreme court' }, 'Only article & adjectives shift!'],
          [{ es: 'el cura', en: 'priest' }, { es: 'la cura', en: 'cure / remedy' }, '*La testigo nerviosa* vs. *El testigo nervioso*'],
          [{ es: 'el frente', en: 'front / war front' }, { es: 'la frente', en: 'forehead' }, '*El/la guía* = tour guide (*la guía* = guidebook!)'],
          [{ es: 'el papa', en: 'the Pope' }, { es: 'la papa', en: 'potato (LatAm!)' }, 'Capitalized *el Papa* = Pope!']
        ]
      },
      {
        t: 'explain',
        h: 'Adjectives That Change Meaning When Moved (ad4) & Clarifying su (ad8)',
        p: [
          'Ordinary descriptive adjectives stand **after** the noun (*una casa blanca*). Put these core adjectives **in front** and you flip straight from *literal fact* to *figurative evaluation*: **un gran país** (a great country — *grande* shortens to *gran*!) vs. **un país grande** (physically large); **un viejo amigo** (longtime buddy) vs. **un amigo viejo** (elderly); **un nuevo carro** (another / new-to-me car) vs. **un carro nuevo** (brand-new!); **una pobre mujer** (unfortunate woman) vs. **una mujer pobre** (low-income); **cierto día** (a certain/one day) vs. **una noticia cierta** (a verified/true report).',
          'And with possessives (**ad8**), place stressed forms **after** the noun for *"of mine / of yours"* (**un amigo mío, una idea tuya**) — and disambiguate slippery *su* instantly using **de él / de ella / de ustedes / de ellos**: *Hablé con **la jefa de ella**, no con la de él.*'
        ]
      },
      {
        t: 'contrast',
        h: 'Paired Precision Shots',
        items: [
          { left: 'Me siento un dolor en el hombro.', leftEn: 'Wait — that sounds wrong!', right: 'Siento un dolor en el hombro. / Me siento mal.', rightEn: 'Spotless C2 accuracy', why: 'Run the 1-second test: ask *¿qué?* (**un dolor** = noun → **sentir**, no *me*!). Ask *¿cómo?* (**mal** = state → **sentirse**!).' },
          { left: 'Es un pobre hombre (pity) · un viejo amigo (years)', leftEn: 'BEFORE = figurative / emotional', right: 'Es un hombre pobre (money) · un amigo viejo (age)', rightEn: 'AFTER = literal / factual', why: 'Sliding one single word left or right shifts the lens from poetry/opinion straight to objective fact!' }
        ]
      },
      {
        t: 'dialogue',
        h: 'Curator & Journalist in Cusco',
        setting: 'Restored colonial gallery near Plaza de Armas, Cusco',
        lines: [
          { who: 'Inés (la guía)', sex: 'f', es: 'Aquí observamos una pieza antigua que hallaron bajo la plaza en el frente sur.', en: 'Here we observe an ancient piece they found beneath the square on the southern front.', note: '**La guía** (common-gender!) + **observamos** (study closely) + **hallaron** (formal discovery!) + **el frente** (front, NOT forehead!).' },
          { who: 'Marcos', sex: 'm', es: 'Siento una emoción enorme. ¿Y el museo queda cerca de la sala principal? Aguardo el turno de la directora.', en: 'I feel tremendous emotion. And is the museum located near the main hall? I am awaiting the director’s turn.', note: '**Siento + noun** + LatAm **quedar** (location!) + **aguardo** (expectant formal waiting!).' },
          { who: 'Inés (la guía)', sex: 'f', es: 'Sí, una vieja amiga mía trabaja con ella. Ahí viene la testigo clave — ¿se siente lista para grabar?', en: 'Yes, a longtime friend of mine works with her. Here comes the key witness — do you feel ready to record?', note: '**Una vieja amiga mía** (longtime + stressed possessive!) + **la testigo** (invariant noun!) + **se siente + adj**!' }
        ]
      },
      {
        t: 'tip',
        kind: 'hack',
        h: 'The 1-Second sentir vs. sentirse Trick',
        body: 'Cover the verb and stare at the **next word**: if it is a **noun** (*frío, miedo, alegría, lástima, pena, un dolor*), drop the pronoun and use **sentir** (*Siento frío*). If it is an **adjective or adverb** (*bien, mal, cansado, listo, orgulloso*), add the reflexive pronoun and use **sentirse** (*Me siento cansado*). Zero guesswork forever!'
      },
      {
        t: 'try',
        q: 'Which sentence uses sentir / sentirse with 100% accuracy?',
        opts: [
          'Me siento frío hoy.',
          'Siento mucho orgullo y me siento muy feliz.',
          'Me siento un dolor fuerte.',
          'Siento muy tranquilo ahora.'
        ],
        a: 'Siento mucho orgullo y me siento muy feliz.',
        say: 'Siento mucho orgullo y me siento muy feliz.',
        why: '**Orgullo** is a noun → **siento**. **Feliz** is an adjective → **me siento**! Both halves nailed cleanly.'
      },
      {
        t: 'try',
        q: 'Decode the pair: "La capital necesita más capital" and "En la orden pedí mantener el orden."',
        opts: [
          'capital city / money  ·  command or meal order / tidiness',
          'money / capital city  ·  tidiness / command',
          'capital city / capital city  ·  menu / priest',
          'tax / Pope  ·  comma / cut'
        ],
        a: 'capital city / money  ·  command or meal order / tidiness',
        why: '**La capital** = city, **el capital** = funds; **la orden** = command / restaurant order, **el orden** = neatness / sequence!'
      },
      {
        t: 'try',
        q: 'What does "Es una gran amiga, aunque ayer compró un carro nuevo" mean?',
        opts: [
          'She is a physically tall friend; she bought another used car',
          'She is a great friend; she bought a brand-new car',
          'She is an elderly friend; she sold her car',
          'She is a great friend; she bought another car (new to her)'
        ],
        a: 'She is a great friend; she bought a brand-new car',
        say: 'Es una gran amiga, aunque ayer compró un carro nuevo.',
        why: '**Gran** *before* = great/admirable; **nuevo** *after* = brand-new straight from the dealer! (Flip to *nuevo carro* for "another/new-to-me car.")'
      },
      {
        t: 'try',
        q: 'In an academic essay, which verb elevates "encontrar" and which elevates "esperar"?',
        opts: ['mirar / quedar', 'hallar / aguardar', 'devolver / traer', 'observar / quedarse'],
        a: 'hallar / aguardar',
        say: 'Hallaron la carta que aguardaban desde mayo.',
        why: '**Hallar** is the formal/literary partner of *encontrar*, and **aguardar** adds heightened suspense/formality to *esperar* — watch for both in our next lesson’s poems!'
      }
    ],
    vocab: [
      ['hallar', 'to find / discover (formal)'],
      ['aguardar', 'to await (formal / literary)'],
      ['observar', 'to examine / observe closely'],
      ['quedar', 'to be located (LatAm)'],
      ['el / la capital', 'funds (m) / capital city (f)'],
      ['el / la orden', 'tidiness (m) / command or order (f)'],
      ['el / la frente', 'front (m) / forehead (f)'],
      ['el / la cura', 'priest (m) / cure (f)'],
      ['el / la testigo', 'witness (invariant)', 'mf'],
      ['el / la guía', 'guide (person); guidebook (f)', 'mf'],
      ['viejo amigo vs amigo viejo', 'longtime friend vs elderly friend'],
      ['un amigo mío', 'a friend of mine']
    ]
  },

  {
    id: 'u9l3',
    unit: 'u9',
    num: '9.3',
    level: 'C1',
    mins: 10,
    title: 'Reading Latin American Literature Unassisted',
    sub: 'Decode classic verse without a dictionary: guided close-reading of José Martí, Amado Nervo, and Rubén Darío — then read every full poem in #read!',
    sourceNote: 'Original literary pedagogy drawing on Instituto Cervantes C1 reading guidelines and Camino Español’s public-domain poem collection (#read). Brief fair excerpts only.',
    goals: [
      'Apply a 4-step close-reading method to unlock poetic word order (hyperbaton) and rhythm.',
      'Spot classic literary forms in context: unaccented mas, -se subjunctive, hallar, aguardar, and neuter lo.',
      'Appreciate the distinct voices of Martí (Cuba), Nervo (Mexico), and Darío (Nicaragua).',
      'Read all three full poems unassisted in Camino Español’s Read → Books shelf (#read).'
    ],
    patterns: ['av6', 'sb14'],
    blocks: [
      {
        t: 'explain',
        h: 'Classic Poetry Is Closer Than You Think',
        p: [
          'Learners often assume poems by **José Martí, Amado Nervo, and Rubén Darío** demand PhD Spanish. In reality, you already hold every single grammar key! Literature mostly bends **word order**, drops one filler word for meter, and swaps in two or three elevated cousins you just met in Lesson 9.2 (**hallar, aguardar, mas, fuese**).',
          'Below are brief excerpts from three icons waiting inside **Read → Books** (#read). Read them out loud slowly — Spanish poetry is written for the *ear* first!'
        ]
      },
      {
        t: 'steps',
        h: 'The 4-Step Close-Reading Method',
        items: [
          ['1. Sound before sense', 'Read the stanza aloud once at a steady pace. Pure vowels and rhyme glue the phrasing together before your analytical brain even steps in.', 'Cultivo una rosa blanca, en julio como enero.'],
          ['2. Straighten hyperbaton', 'Poets invert word order for rhyme (*Cardo ni ortiga cultivo* → *No cultivo ni cardo ni ortiga*). Untangle back into plain Subject–Verb–Object prose!', 'No cultivo ni cardo ni ortiga.'],
          ['3. Flag literary twins', 'Circle one-word elevation cues: **mas** (= *pero*, no accent!), **-se** (= *-ra* imperfect subjunctive), **hallar** (*encontrar*), **aguardar** (*esperar*), **faz** (*rostro/cara*).', 'mas, fuese, hallé, aguarda'],
          ['4. Catch the heartbeat', 'Summarize the emotional turn in one plain Spanish sentence (*"Quiere devolver bondad incluso al enemigo"*), then open the full poem in **Read** (#read) to tap only unfamiliar words!', 'Cultivo la rosa blanca.']
        ]
      },
      {
        t: 'explain',
        h: 'Excerpt 1 — José Martí, "Cultivo una rosa blanca" (Cuba, 1891)',
        p: [
          'From *Versos sencillos*: *"Cultivo una rosa blanca / en julio como enero, / para el amigo sincero / que me da su mano franca."* ... *"Cardo ni ortiga cultivo; / cultivo la rosa blanca."*',
          'Notice how **radiantly simple** Martí is! One tiny poetic shift appears in **Cardo ni ortiga cultivo** — he pulls the objects to the front (just like topicalization in Lesson 8.1!) and trims the first *ni* to fit an eight-syllable Cuban verse rhythm (*octosílabo*). Read all 8 lines with tap-to-gloss help and audio in **Read → Books** (#read)!'
        ]
      },
      {
        t: 'explain',
        h: 'Excerpt 2 — Amado Nervo, "En paz" (Mexico, 1915)',
        p: [
          'From Mexico’s beloved sonnet of gratitude: *"¡mas tú no me dijiste que mayo fuese eterno! / Hallé sin duda largas las noches de mis penas..."* ... *"¡Vida, nada me debes! / ¡Vida, estamos en paz!"*',
          'THREE C1–C2 treasures live inside two lines: **(1)** unaccented **mas** = literary *pero* ("but") — never confuse it with accented *más* ("more")!; **(2)** **fuese** = the literary **-se** twin of *fuera* (imperfect subjunctive of *ser*, triggered because *dijiste* is negated!); **(3)** **hallé** = elevated preterite of *hallar* (*encontré*). Open **Read → Books** (#read) for the full 16-line poem!'
        ]
      },
      {
        t: 'explain',
        h: 'Excerpt 3 — Rubén Darío, "Lo fatal" (Nicaragua, 1905)',
        p: [
          'From *Cantos de vida y esperanza*: *"Dichoso el árbol, que es apenas sensitivo,"* ... *"y la tumba que aguarda con sus fúnebres ramos, / ¡y no saber adónde vamos, / ni de dónde venimos!..."*',
          'Look at **modernismo** flexing every muscle you trained: the title **Lo fatal** uses **neuter lo** to turn an adjective into a haunting abstract noun ("that which is inevitable / fated"); **aguarda** brings poetic suspense (*espera*); and **adónde** (motion *to* where) mirrors **de dónde** (origin *from* where) in a breathtaking closing breath. Read all 13 lines inside **Read → Books** (#read)!'
        ]
      },
      {
        t: 'table',
        h: 'Pocket Literary Decoder (Keep Beside Your Book)',
        cols: ['Literary Form', 'Plain Everyday Twin', 'Seen In'],
        rows: [
          [{ es: 'mas (no accent!)', en: 'pero' }, 'but / yet (never confuse with *más* = more!)', 'Nervo (*En paz*)'],
          [{ es: 'fuese / tuviese', en: 'fuera / tuviera' }, 'literary -se imperfect subjunctive', 'Nervo (*En paz*)'],
          [{ es: 'hallé / aguarda', en: 'encontré / espera' }, 'elevated synonyms from Lesson 9.2', 'Nervo & Darío'],
          [{ es: 'cardo ni ortiga cultivo', en: 'no cultivo ni cardo ni ortiga' }, 'fronted negation + omitted opening *ni*', 'Martí (*Cultivo...*)'],
          [{ es: 'lo fatal / dichoso', en: 'el destino / afortunado' }, 'neuter *lo* + poetic blessing adjective', 'Darío (*Lo fatal*)'],
          [{ es: 'la faz / la pesadumbre', en: 'la cara / la tristeza profunda' }, 'classic lyric nouns', 'Nervo & Darío']
        ]
      },
      {
        t: 'tip',
        kind: 'culture',
        h: 'Your Next Three Stops on the #read Shelf',
        body: 'Once Martí, Nervo, and Darío feel like old friends in **Read → Books** (#read), jump right into Camino Español’s original prose climbing from **B2 to C2**: **La carta en el balcón** (Cartagena, B2), **El cuaderno del sur** (Patagonia, C1), and **Donde el cielo toca la sal** (Bolivia’s Salar de Uyuni, C2) — every single line tappable with audio!'
      },
      {
        t: 'try',
        q: 'In Nervo’s line "¡mas tú no me dijiste que mayo fuese eterno!", what does unaccented "mas" mean?',
        opts: ['more', 'my', 'but / yet', 'badly'],
        a: 'but / yet',
        say: 'mas tú no me dijiste que mayo fuese eterno',
        why: 'Unaccented **mas** is the literary twin of **pero** ("but / yet"). Only accented **más** means "more"!'
      },
      {
        t: 'try',
        q: 'In that exact same line, why did Nervo write "fuese" instead of "es"?',
        opts: [
          'It is a plural noun',
          'It is the literary -se imperfect subjunctive of ser after negated past "no me dijiste que"',
          'It is future subjunctive from a legal contract',
          'It is an imperative command to life'
        ],
        a: 'It is the literary -se imperfect subjunctive of ser after negated past "no me dijiste que"',
        say: 'fuese eterno',
        why: 'Negated reporting verb in past gear (**no me dijiste que**) triggers **imperfect subjunctive** — Nervo picks the classic poetic **-se** twin of *fuera*!'
      },
      {
        t: 'try',
        q: 'Why does Rubén Darío title his poem "Lo fatal" instead of "El fatal"?',
        opts: [
          'Because "fatal" is feminine in Nicaragua',
          'Neuter "lo" turns the adjective into an abstract concept ("the inevitable / fated")',
          'Because it is a typo for "la"',
          'It refers to a specific tree named Fatal'
        ],
        a: 'Neuter "lo" turns the adjective into an abstract concept ("the inevitable / fated")',
        say: 'Lo fatal',
        why: 'Just like *lo bueno* or *lo importante* (Lesson 8.1), **neuter lo + adjective** lifts *fatal* into a sweeping universal concept!'
      }
    ],
    vocab: [
      ['cultivar', 'to cultivate / grow'],
      ['sincero / franco', 'sincere / candid'],
      ['el cardo / la ortiga', 'thistle / nettle', 'm'],
      ['mas', 'but / yet (literary, no accent)'],
      ['la faz', 'face / countenance (literary)', 'f'],
      ['la pesadumbre', 'deep grief / sorrow', 'f'],
      ['dichoso / dichosa', 'blessed / fortunate'],
      ['el rumbo', 'course / heading / direction', 'm'],
      ['aguardar', 'to await'],
      ['adónde vs de dónde', 'to where vs from where']
    ]
  },

  {
    id: 'u9l4',
    unit: 'u9',
    num: '9.4',
    level: 'C2',
    mins: 9,
    title: 'Becoming Self-Running: Shadowing, 4-Strand Loops & Living in Spanish',
    sub: 'Stop studying Spanish as a school subject: build a balanced weekly engine using Paul Nation’s 4 Strands, shadowing, and every Camino Español tool.',
    sourceNote: 'Original synthesis grounded in Paul Nation’s 4-Strand framework, Dreaming Spanish comprehensible input, FSI shadowing practice, and Camino Español’s built-in tools.',
    goals: [
      'Balance every week evenly across Paul Nation’s four 25% strands: Input, Output, Language Study, and Fluency.',
      'Execute a 10-minute shadowing routine to lock in native melody, speed, and word linking (sinalefa).',
      'Plug Camino Español’s Stories, Books, Texting, Checkups, and 4/3/2 Sprints into one sustainable schedule.',
      'Diagnose and break any B2–C2 plateau by shifting the language of your real-world curiosity.'
    ],
    patterns: ['av7', 'la9'],
    blocks: [
      {
        t: 'explain',
        h: 'The Day Spanish Stops Being a Course and Becomes Your Life',
        p: [
          'Here is the honest truth every polyglot eventually discovers: **no app, textbook, or teacher hands you C2 fluency** — courses hand you the map, the grammar instincts, and the courage. **Real fluency is built by an engine that runs automatically after Lesson 9.4 finishes.**',
          'Language researcher **Paul Nation** proved that the fastest, most durable learners split their weekly time evenly into **four 25% strands**. Drop one strand and you stall (all input without output = "I understand everything but freeze"; all grammar drills without input = "I know the rules but miss fast natives!").'
        ]
      },
      {
        t: 'table',
        h: 'Paul Nation’s 4-Strand Weekly Balance (Tracked in #progress!)',
        cols: ['Strand (Target: 25% each)', 'What It Actually Does', 'Your Camino Español Home'],
        rows: [
          ['**Meaning-Focused Input** (25%)', 'Listening & reading where you understand ~95%+ — builds instinct & vocabulary organically', 'Stories & Books in **Read** (#read) + LatAm podcasts & Dreaming Spanish-style videos'],
          ['**Meaning-Focused Output** (25%)', 'Speaking & writing to express *real* ideas — reveals gaps fast', 'Live chats in **Texting** (#texting), voice notes, journaling, language exchanges'],
          ['**Language-Focused Learning** (25%)', 'Deliberate focus on rules, sounds, patterns, feedback', '**Play** (#play) spaced reviews, **Patterns** (#patterns), **Tables & Atlas** (#tables)'],
          ['**Fluency Development** (25%)', 'Racing words you *already know* under gentle time pressure — kills hesitation!', '**Blitz** decks & **4/3/2 Speaking Sprints** (90s → 60s → 45s) in **Blitz** (#blitz)!']
        ]
      },
      {
        t: 'steps',
        h: 'Your Concrete Weekly Blueprint (~3.5 Hours That Actually Compound)',
        items: [
          ['Mon · Wed · Fri (Input + Output)', '15 min reading one graded story or poem/essay page in **Read** (#read) with audio on + 10 min replying naturally to a regional persona in **Texting** (#texting).', 'Leo y contesto mensajes en español.'],
          ['Tue · Thu (Study + Fluency)', '10 min due cards in **Play** (#play) + 10 min **4/3/2 Speaking Sprint** in **Blitz** (#blitz) — retell the exact same story in 90s, then 60s, then 45s!', 'Hablar cada vez con más soltura.'],
          ['Saturday (Real Ear + Proof)', '15 min **shadowing** a favorite Latin American podcast/creator + 10 min unseen **C-Test or EIT** inside **Checkup** (#checkup) to measure real growth with zero memorization!', 'Mido mi progreso real.'],
          ['Sunday (Joy + Balance)', 'Check your 4-Strand chart inside **Progress** (#progress) — spot the lightest bar for next week, then spend 20 minutes enjoying music, comedy, or cooking strictly in Spanish!', '¡A disfrutar en español!']
        ]
      },
      {
        t: 'explain',
        h: 'How to Shadow Like a Voice Actor (10 Minutes a Day)',
        p: [
          'Shadowing trains your mouth muscles and ear *simultaneously* — far faster than reading silently:',
          '1. Pick **2 minutes** of crisp Latin American audio (a podcast intro, a *Read it to me* passage from **Read** (#read), or a video from your favorite country — Mexico, Colombia, Argentina, Chile, or the Caribbean).',
          '2. **Listen once** with zero speaking, catching the mood and meaning. Now replay and **echo aloud 0.3 seconds behind the speaker** — never wait for the sentence to finish! Copy their **melody, pauses, breath groups, and vowel linking (*sinalefa*: *me encanta → men-CAN-ta*)**. If you stumble, drop three words and hop right back onto the beat.'
        ]
      },
      {
        t: 'table',
        h: 'Plateau Diagnostics: Pick the Right Remedy Inside the App',
        cols: ['What You Feel', 'Missing Strand', 'Exact Fix This Week'],
        rows: [
          ['"I understand podcasts but freeze when speaking."', 'Fluency & Output', 'Run 3x **4/3/2 Sprints** in **Blitz** (#blitz) + send daily **#texting** replies without drafting in English.'],
          ['"I read B2 essays fine, yet natives fly past my ear."', 'Audio Input / Dialects', 'Re-read **Unit 7** + **Casual** (#casual) chats + shadow 10m/day of fast MX/AR/CL/PR audio.'],
          ['"I still translate silently from English before talking."', 'Automaticity', 'Practice **Play** (#play) Pattern drills aloud, speed up **Blitz**, and think in *chunks* (*es que, o sea, darse cuenta de*).'],
          ['"I cannot tell if I am actually improving anymore."', 'Objective Feedback', 'Take an unseen **C-Test** or **EIT** in **Checkup** (#checkup) once a month and compare your curve!']
        ]
      },
      {
        t: 'tip',
        kind: 'culture',
        h: 'The True B2 → C2 Secret: Follow Curiosity, Not Textbooks',
        body: 'Once your grammar scaffolding stands tall, stop asking *"What Spanish should I study tonight?"* and start asking **"What do I genuinely love learning about — in Spanish?"** Football tactics from Buenos Aires, street-food chemistry from Oaxaca, tech podcasts from Medellín, indie cinema from Santiago, classic poetry from Havana. When Spanish carries real curiosity, your brain stops resisting and starts absorbing automatically!'
      },
      {
        t: 'dialogue',
        h: 'Six Months After Finishing Lesson 9.4',
        setting: 'Video call between two longtime learners',
        lines: [
          { who: 'Sam', sex: 'm', es: 'La verdad, antes estudiaba dos horas el domingo y luego nada. Ahora hago veinte minutos diarios y, a pesar de que parece poco, avanzo el doble.', en: 'Honestly, before I studied two hours on Sunday and then nothing. Now I do twenty minutes daily and, despite seeming small, I advance twice as fast.', note: 'Consistent daily rhythm beats heroic weekend crams every single time!' },
          { who: 'Priya', sex: 'f', es: 'De hecho, los sprints de 4/3/2 me quitaron el miedo de hablar. Me equivoco a veces, ni modo — sigo adelante y punto.', en: 'Actually, the 4/3/2 sprints took away my fear of speaking. I make mistakes sometimes, oh well — I keep moving forward, period.', note: 'Notice **de hecho**, **ni modo**, and pure C2 calm around imperfection!' },
          { who: 'Sam', sex: 'm', es: '¡Menos mal que empezamos! Nos vemos el sábado para practicar juntos en voz alta.', en: 'Thank goodness we started! See you Saturday to practice out loud together.', note: 'Remember **¡Menos mal!** — thank goodness for sticking with the path (*el camino*).' }
        ]
      },
      {
        t: 'try',
        q: 'You read novels comfortably and know every subjunctive rule, yet you freeze and hesitate when speaking aloud. Which strand needs a boost?',
        opts: [
          'Language-Focused Learning (more grammar charts)',
          'Fluency Development (e.g., 4/3/2 sprints using words you already know)',
          'Silent vocabulary flashcard lists only',
          'Reading legal future subjunctive contracts'
        ],
        a: 'Fluency Development (e.g., 4/3/2 sprints using words you already know)',
        why: 'Pushing **known** language under shrinking time limits (**90s → 60s → 45s** in **Blitz**) rewires hesitation straight into smooth speaking reflexes!'
      },
      {
        t: 'try',
        q: 'What is the core technique of effective shadowing?',
        opts: [
          'Translating each word to English before repeating',
          'Echoing aloud right behind the speaker (~0.3s lag) to copy melody, pauses, and vowel linking',
          'Silently mouthing subtitles at 0.5x speed forever',
          'Pausing after every single word to check conjugation tables'
        ],
        a: 'Echoing aloud right behind the speaker (~0.3s lag) to copy melody, pauses, and vowel linking',
        why: 'Real shadowing trains rhythm, breath, and **sinalefa** (*me encanta → mencanta*) in live time — drop a stumbled word and ride the next beat!'
      },
      {
        t: 'try',
        q: 'Which Camino Español section gives you an objective, unseen check of real-world progress with zero memorized hints?',
        opts: ['Checkup (#checkup) — C-Tests and EIT', 'Re-reading Lesson 0.1', 'Turning off audio permanently', 'Repeating one card 50 times in a row'],
        a: 'Checkup (#checkup) — C-Tests and EIT',
        why: '**Checkup** (#checkup) tests unseen Latin American passages (C-Tests) and elicited imitation sentences (EIT) across A1–C2 so you measure genuine transfer!'
      }
    ],
    vocab: [
      ['la soltura', 'fluency / ease', 'f'],
      ['la constancia', 'consistency / steadiness', 'f'],
      ['el avance', 'progress / breakthrough', 'm'],
      ['el estancamiento', 'plateau / stagnation', 'm'],
      ['la sinalefa', 'vowel linking between words', 'f'],
      ['medir', 'to measure'],
      ['equilibrar', 'to balance'],
      ['equivocarse', 'to make a mistake'],
      ['seguir adelante', 'to keep going forward'],
      ['en voz alta', 'out loud']
    ]
  }
);
