import type { DtzGuideKey, DtzPageCopy, DtzUiCopy } from './types';
import * as vorbereitung from './vorbereitung';
import { brief as deBrief, sprechen as deSprechen, punkte as dePunkte, pruefung as dePruefung } from './de';

// German model texts stay German: the exam is in German.
const deExamples = (copy: DtzPageCopy, index: number) => copy.blocks[index].examples ?? [];

export const ui: DtzUiCopy = {
  breadcrumbHome: 'Home',
  breadcrumbDtz: 'DTZ B1',
  guidesTitle: 'DTZ guides',
  guideLabels: {
    vorbereitung: 'How to prepare for the DTZ B1',
    pruefung: 'How the DTZ exam works',
    punkte: 'DTZ points: when B1, when A2?',
    brief: 'DTZ letter: examples and key points',
    sprechen: 'DTZ speaking parts 1, 2 and 3',
  },
  factsTitle: 'Key facts',
  faqTitle: 'Frequently asked questions',
  sourcesTitle: 'Official sources',
  updated: 'Last checked: 16 December 2026',
  disclaimer: 'Independent learning resource. Not affiliated with BAMF, g.a.s.t. or telc. Only the real exam decides whether you pass.',
  supportTitle: 'App support',
  supportText: 'Questions about the app, purchases or a bug? Write to us. We usually reply within a few days.',
  privacy: 'App privacy policy',
};

export const hub: DtzPageCopy = {
  title: 'DTZ B1 Exam 2026: Format, Points, Letter & Speaking | App',
  description: 'The German test for immigrants (DTZ) explained: format, points for B1, letter examples and speaking parts 1–3. Practise with the iPhone app.',
  eyebrow: 'Deutsch-Test für Zuwanderer',
  h1: 'DTZ B1: understand the exam and practise what counts',
  answer: 'The Deutsch-Test für Zuwanderer (DTZ) is the German exam at the end of the integration course. It takes 100 minutes in writing (listening, reading, a letter) plus about 16 minutes of speaking, and the certificate shows B1 or A2. For an overall B1 you need B1 in speaking, B1 in either “listening and reading” or “writing”, and since 1 November 2026 at least A2 in the remaining part.',
  facts: [
    { value: '100 min', label: 'written exam: listening, reading, letter' },
    { value: '≈ 16 min', label: 'speaking exam, usually in pairs' },
    { value: 'B1 / A2', label: 'the two possible certificate results' },
    { value: '≈ 55 %', label: 'reached B1 in 2025 (about 319,000 test takers)' },
  ],
  blocks: [
    {
      h2: 'What do you need the DTZ for?',
      list: [
        'Finishing the integration course: B1 in the DTZ plus a passed “Leben in Deutschland” test gives you the Zertifikat Integrationskurs.',
        'Naturalisation: German citizenship requires German at level B1. A DTZ certificate at B1 is a common way to prove it.',
        'Residence: a settlement permit often requires German skills too. Your foreigners’ office tells you which level.',
      ],
    },
    {
      h2: 'What the app “DTZ B1 Prüfung: AI Trainer” does',
      paragraphs: ['The iPhone app covers all four parts of the exam, with a focus on the parts where feedback is hard to get without a teacher: the letter and speaking.'],
      list: [
        '10 mock tests for listening and reading in the exam format.',
        'Letter grading: write by hand, take a photo, and get feedback on the four criteria content, communicative design, expression and accuracy.',
        'Speaking with an AI examiner: practise parts 1 to 3 and get feedback.',
        'Explanations in 11 languages, including Turkish, Arabic, Ukrainian, Russian, Persian/Dari, Pashto, Kurmanji, Romanian and Tigrinya.',
        'Free to try: 1 mock test, 1 letter and 1 speaking evaluation. Then Premium weekly (€5.99) or the Exam Pass (€24.99 one-time).',
      ],
    },
  ],
  faq: [
    { q: 'Is this an official DTZ app?', a: 'No. “DTZ B1 Prüfung: AI Trainer” is an independent learning app by Mehmet Karakaya, not affiliated with BAMF, g.a.s.t. or telc. The AI grading is a practice estimate, not an exam result.' },
    { q: 'Is there an Android version?', a: 'Not at the moment. The app is for iPhone (iOS 17 or later).' },
    { q: 'How do I restore a purchase?', a: 'In the app, open the “Ich” tab and tap “Käufe wiederherstellen” (restore purchases). Use the same Apple ID you bought with.' },
    { q: 'How do I cancel my subscription?', a: 'Manage subscriptions in iOS Settings under your name → Subscriptions. The Exam Pass is a one-time payment and does not renew.' },
    { q: 'Are my letters and recordings stored?', a: 'No. They are sent to the AI service only for grading and are not stored. See the privacy policy for details.' },
  ],
  sources: ['bamf', 'gast', 'bgbl', 'stats'],
};

export const pruefung: DtzPageCopy = {
  title: 'DTZ B1 Exam: Format, Duration and Parts (2026)',
  description: 'German test for immigrants: listening (≈25 min), reading (45 min), writing (30 min) and speaking (≈16 min). How the DTZ works, with tips for each part.',
  eyebrow: 'Deutsch-Test für Zuwanderer',
  h1: 'The DTZ exam: format and parts',
  answer: 'The DTZ has a 100-minute written part and a speaking part of about 16 minutes. In writing you answer 20 listening items (≈ 25 min), 25 reading items (45 min) and write one letter or e-mail (30 min). The speaking test is usually done in pairs with two examiners and no preparation time.',
  facts: [
    { value: '20', label: 'listening items, 1 point each' },
    { value: '25', label: 'reading items, 1 point each' },
    { value: '1 of 2', label: 'writing tasks – you choose' },
    { value: '0 min', label: 'preparation time for speaking' },
  ],
  blocks: [
    {
      h2: 'The four parts at a glance',
      table: {
        head: ['Part', 'Time', 'What you do'],
        rows: [
          ['Listening (Hören)', 'approx. 25 min', '4 parts, 20 items: announcements, phone messages, conversations, opinions. Each text is played once.'],
          ['Reading (Lesen)', '45 min', '5 parts, 25 items with everyday texts: ads, letters, notices, directories.'],
          ['Writing (Schreiben)', '30 min', 'One letter or e-mail on one of two tasks, covering four content points.'],
          ['Speaking (Sprechen)', 'approx. 16 min', 'Introduce yourself, talk about an experience, plan something together.'],
        ],
      },
    },
    {
      h2: 'How exam day works',
      ordered: true,
      list: [
        'Bring a valid ID. Phones stay off.',
        'The written part comes first: listening, then reading and writing. You mark answers on the answer sheet.',
        'The speaking test usually takes place the same day or shortly after, normally in pairs.',
        'Marking is central. You receive a certificate showing B1 or A2, or a notice if the result is below A2.',
      ],
    },
    {
      h2: 'Tips for each part',
      list: [
        'Listening: read the task before the audio. You hear each text once, so focus on numbers, times and places.',
        'Reading: plan your 45 minutes (about 9 minutes per part) and don’t get stuck on one hard item.',
        'Writing: cover all four content points. A missing point costs more than a grammar mistake. Don’t forget greeting and sign-off.',
        'Speaking: answer in full sentences and react to your partner. Asking questions counts too.',
      ],
    },
  ],
  faq: [
    { q: 'How long does the DTZ take in total?', a: 'The written part takes 100 minutes, the speaking part about 16 minutes. With breaks and waiting, plan half a day.' },
    { q: 'Who runs the DTZ?', a: 'g.a.s.t. administers the DTZ on behalf of BAMF; approved integration course providers hold the exams. Marking is central, with uniform standards.' },
    { q: 'Can I retake the exam?', a: 'Yes. Under certain conditions one retake is free. Ask your course provider which rule applies to you.' },
    { q: 'Where can I find official practice tests?', a: 'g.a.s.t. publishes free practice sets with audio (link below under sources).' },
  ],
  sources: dePruefung.sources,
};

export const punkte: DtzPageCopy = {
  title: 'DTZ Points: When Do You Get B1 or A2? (2026 Table)',
  description: 'DTZ score table: listening and reading B1 from 33 of 45, writing from 15 of 20, speaking from 75 of 100. The new rule since 1 Nov 2026 explained.',
  eyebrow: 'DTZ points and grading',
  h1: 'DTZ points: when do you get B1 and when A2?',
  answer: 'In the DTZ you reach B1 with at least 33 of 45 points in “listening and reading”, 15 of 20 in “writing” and 75 of 100 in “speaking”. The overall result is B1 if speaking is B1, one of the two written parts is B1 and, since 1 November 2026, the other written part is at least A2.',
  facts: [
    { value: '33 / 45', label: 'listening + reading for B1' },
    { value: '15 / 20', label: 'writing for B1' },
    { value: '75 / 100', label: 'speaking for B1' },
    { value: '1 Nov 2026', label: 'new rule: no part below A2 for B1' },
  ],
  blocks: [
    {
      h2: 'The score table',
      table: {
        head: ['Result', 'Listening + reading', 'Writing', 'Speaking'],
        rows: [
          ['B1', '33–45', '15–20', '75–100'],
          ['A2', '20–32', '7–14', '35–74.5'],
          ['below A2', '0–19', '0–6', '0–34.5'],
        ],
      },
      paragraphs: ['Listening (20 points) and reading (25 points) are added together. Writing and speaking are scored separately.'],
    },
    {
      h2: 'How the overall result is decided',
      list: [
        'Speaking is decisive: it must always reach the level shown on the certificate.',
        'Overall B1: speaking B1 + “listening and reading” B1 or “writing” B1 + the remaining part at least A2.',
        'Overall A2: speaking A2 + at least one of the two written parts A2.',
        'Below A2 there is no certificate, only a notice of your result.',
      ],
    },
    {
      h2: 'What changed on 1 November 2026?',
      paragraphs: [
        'Until the end of October 2026, B1 in speaking plus B1 in one written part was enough; the third part could be as low as zero. Some candidates therefore skipped the letter.',
        'The amended Integrationskurstestverordnung (Federal Law Gazette 2026 I No. 306, in force since 1 November 2026) now requires at least A2 in the remaining part. For the letter that means at least 7 of 20 points.',
      ],
    },
    {
      h2: 'Examples',
      table: {
        head: ['Speaking', 'Listening + reading', 'Writing', 'Overall'],
        rows: (dePunkte.blocks[3].table?.rows ?? []).map((row) =>
          row.map((cell) => cell.replace('unter A2', 'below A2').replace('seit 1.11.2026', 'since 1 Nov 2026'))),
      },
    },
  ],
  faq: [
    { q: 'How many points do I need for B1 in the DTZ?', a: 'At least 75 of 100 in speaking, plus either 33 of 45 in listening and reading or 15 of 20 in writing. Since 1 November 2026 the other written part needs at least A2 (20 or 7 points).' },
    { q: 'Can I get B1 with A2 in speaking?', a: 'No. Speaking must always reach the overall level. With A2 in speaking, the overall result is A2 at most.' },
    { q: 'Is DTZ B1 enough for German citizenship?', a: 'Naturalisation requires German at B1, and a DTZ certificate at B1 is a common proof. You also need the passed naturalisation test. The naturalisation authority decides in your case.' },
    { q: 'How is the letter graded?', a: 'On four criteria: communicative design, expression, accuracy and content – 20 points in total.' },
  ],
  sources: dePunkte.sources,
};

export const brief: DtzPageCopy = {
  title: 'DTZ Letter Examples B1: Key Points, Model Letters, Phrases',
  description: 'Writing the DTZ letter: three model letters in German (sick note, rescheduling, complaint), the four key points, useful phrases and the 4 grading criteria.',
  eyebrow: 'DTZ writing',
  h1: 'DTZ letter: examples, key points and phrases for B1',
  answer: 'In the DTZ you write one letter or e-mail in 30 minutes. You pick one of two tasks and must cover all four content points (Leitpunkte). Graders score communicative design, expression, accuracy and content; B1 needs at least 15 of 20 points.',
  facts: [
    { value: '30 min', label: 'time for the letter' },
    { value: '4', label: 'key points, all must appear' },
    { value: '15 / 20', label: 'points for B1' },
    { value: '7 / 20', label: 'minimum needed since 1 Nov 2026' },
  ],
  blocks: [
    {
      h2: 'A structure that always works',
      ordered: true,
      list: [
        'Place and date top right (e.g. “Köln, 16.12.2026”).',
        'A one-line subject (“Betreff: …”).',
        'Greeting: “Sehr geehrte Frau …,” / “Sehr geehrter Herr …,” or “Liebe …,” for people you know.',
        'Opening: one sentence on why you are writing.',
        'One sentence or short paragraph per key point, in the order of the task.',
        'Closing: a request or thanks (“Ich freue mich auf Ihre Antwort.”).',
        'Sign-off and name: “Mit freundlichen Grüßen” or “Viele Grüße”.',
      ],
    },
    {
      h2: 'Example 1: sick note to the course teacher',
      paragraphs: ['Our practice task: you are ill and cannot attend tomorrow. Key points: reason, how long, homework, ask for materials.'],
      examples: deExamples(deBrief, 1),
    },
    {
      h2: 'Example 2: rescheduling an appointment',
      paragraphs: ['Our practice task: you cannot make your appointment at the citizens’ office. Key points: appointment, reason, new date, question about documents.'],
      examples: deExamples(deBrief, 2),
    },
    {
      h2: 'Example 3: complaint to the property management',
      paragraphs: ['Our practice task: the heating in your flat is broken. Key points: problem, since when, consequences, what you expect.'],
      examples: deExamples(deBrief, 3),
    },
    {
      h2: 'German phrases that fit almost any task',
      list: deBrief.blocks[4].list,
    },
    {
      h2: 'The four grading criteria',
      list: [
        'Content (Inhalt): are all four key points answered and does the text fit the task?',
        'Communicative design (Kommunikative Gestaltung): greeting, opening, closing, sign-off; do the sentences connect logically?',
        'Expression (Ausdruck): suitable and varied vocabulary.',
        'Accuracy (Korrektheit): how much do grammar and spelling mistakes get in the way?',
      ],
    },
  ],
  faq: [
    { q: 'How long should the DTZ letter be?', a: 'There is no fixed word count. What matters is that all four key points appear – in practice usually 8 to 12 sentences.' },
    { q: 'What if I forget a key point?', a: 'You lose points mainly for content. Tick off each key point before you hand in.' },
    { q: 'Formal or informal?', a: 'It depends on the task: authorities, landlords and teachers get “Sie”, friends get “du”. Stick to one form throughout.' },
    { q: 'Can I memorise a letter?', a: 'Memorised letters rarely fit the task. Learn the structure and phrases instead and practise with new tasks.' },
  ],
  sources: deBrief.sources,
};

export const sprechen: DtzPageCopy = {
  title: 'DTZ Speaking Parts 1, 2, 3: Questions, Examples, Phrases',
  description: 'DTZ speaking B1: part 1 introduce yourself, part 2 talk about experiences, part 3 plan something together. Typical questions, sample answers and phrases.',
  eyebrow: 'DTZ speaking',
  h1: 'DTZ speaking: parts 1, 2 and 3 with typical questions',
  answer: 'The DTZ speaking test lasts about 16 minutes, usually in pairs and without preparation time. In part 1 you introduce yourself, in part 2 you talk about an everyday topic and your own experience, and in part 3 you plan something with your partner. B1 needs at least 75 of 100 points.',
  facts: [
    { value: '≈ 16 min', label: 'length of the speaking test' },
    { value: '2', label: 'examiners: one leads, one assesses' },
    { value: '75 / 100', label: 'points for B1' },
    { value: '4', label: 'criteria: pronunciation, accuracy, expression, task completion' },
  ],
  blocks: [
    {
      h2: 'Part 1: introduce yourself',
      paragraphs: ['You talk about yourself, then the examiners ask follow-up questions. Typical topics: name, origin, where you live, family, work or training, languages, hobbies, plans. Typical questions (in German):'],
      list: deSprechen.blocks[0].list,
      examples: deSprechen.blocks[0].examples,
    },
    {
      h2: 'Part 2: talk about experiences',
      paragraphs: ['The topic is everyday life – shopping, housing, work, health or free time – often starting from a picture. You briefly describe what you see, then talk about your own experience and discuss it with the examiners. Useful German phrases:'],
      list: deSprechen.blocks[1].list,
    },
    {
      h2: 'Part 3: plan something together',
      paragraphs: ['You and your partner plan an activity, for example a class party, a trip or helping a friend move. You make suggestions, react to your partner’s ideas and agree. Useful German phrases:'],
      list: deSprechen.blocks[2].list,
      examples: deSprechen.blocks[2].examples,
    },
    {
      h2: 'How to score more points',
      list: [
        'Answer in full sentences and give reasons with “weil” or “denn”.',
        'Ask your partner questions – managing the conversation is part of task completion.',
        'If you don’t understand: “Können Sie die Frage bitte wiederholen?” Asking is allowed.',
        'Practise out loud and record yourself so you hear where you hesitate.',
      ],
    },
  ],
  faq: [
    { q: 'Do I get preparation time in DTZ speaking?', a: 'No. There is no preparation time; you respond straight away.' },
    { q: 'Do I have to take the test with a partner?', a: 'Usually yes, as a pair exam. Individual exams are the exception.' },
    { q: 'Why is speaking so important?', a: 'Speaking must always reach the overall level. Without B1 in speaking there is no B1 on the certificate.' },
    { q: 'How can I practise without a partner?', a: 'Record yourself on your phone or practise with an AI examiner, for example in the app “DTZ B1 Prüfung: AI Trainer”.' },
  ],
  sources: deSprechen.sources,
};

export const guides: Record<DtzGuideKey, DtzPageCopy> = { vorbereitung: vorbereitung.en, pruefung, punkte, brief, sprechen };
