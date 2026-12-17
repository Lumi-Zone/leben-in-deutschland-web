import type { DtzGuideKey, DtzPageCopy, DtzUiCopy } from './types';
import * as vorbereitung from './vorbereitung';

export const ui: DtzUiCopy = {
  breadcrumbHome: 'Startseite',
  breadcrumbDtz: 'DTZ B1',
  guidesTitle: 'DTZ-Ratgeber',
  guideLabels: {
    vorbereitung: 'DTZ B1 vorbereiten: Lernplan und Tipps',
    pruefung: 'Ablauf der DTZ-Prüfung',
    punkte: 'DTZ Punkte: wann B1, wann A2?',
    brief: 'DTZ Brief: Beispiele und Leitpunkte',
    sprechen: 'DTZ Sprechen Teil 1, 2 und 3',
  },
  factsTitle: 'Kurz und knapp',
  faqTitle: 'Häufige Fragen',
  sourcesTitle: 'Offizielle Quellen',
  updated: 'Stand: 16. Dezember 2026',
  disclaimer: 'Unabhängiges Lernangebot. Keine Verbindung zu BAMF, g.a.s.t. oder telc. Ob Sie bestehen, entscheidet allein die echte Prüfung.',
  supportTitle: 'Support zur App',
  supportText: 'Fragen zur App, zu Käufen oder Fehlern? Schreiben Sie uns. Wir antworten meist innerhalb weniger Tage.',
  privacy: 'Datenschutzerklärung der App',
};

export const hub: DtzPageCopy = {
  title: 'DTZ B1 Prüfung 2026: Ablauf, Punkte, Brief & Sprechen | App',
  description: 'Der Deutsch-Test für Zuwanderer (DTZ) einfach erklärt: Aufbau, Punkte für B1, Brief-Beispiele und Sprechen Teil 1–3. Mit iPhone-App zum Üben.',
  eyebrow: 'Deutsch-Test für Zuwanderer',
  h1: 'DTZ B1: Prüfung verstehen und gezielt üben',
  answer: 'Der Deutsch-Test für Zuwanderer (DTZ) ist die Sprachprüfung am Ende des Integrationskurses. Er dauert 100 Minuten schriftlich (Hören, Lesen, Schreiben) plus etwa 16 Minuten mündlich und zeigt Ihr Ergebnis als B1 oder A2. Für das Gesamtergebnis B1 brauchen Sie B1 im Sprechen, B1 in „Hören und Lesen“ oder im „Schreiben“ und seit 1. November 2026 mindestens A2 im dritten Teil.',
  facts: [
    { value: '100 Min.', label: 'schriftliche Prüfung: Hören, Lesen, Brief' },
    { value: '≈ 16 Min.', label: 'mündliche Prüfung, meist zu zweit' },
    { value: 'B1 / A2', label: 'zwei mögliche Ergebnisse im Zertifikat' },
    { value: '≈ 55 %', label: 'erreichten 2025 das Niveau B1 (rund 319.000 Teilnehmende)' },
  ],
  blocks: [
    {
      h2: 'Wofür brauchen Sie den DTZ?',
      list: [
        'Abschluss des Integrationskurses: Mit B1 im DTZ und dem bestandenen Test „Leben in Deutschland“ erhalten Sie das Zertifikat Integrationskurs.',
        'Einbürgerung: Für die Einbürgerung brauchen Sie Deutschkenntnisse auf B1. Ein DTZ-Zertifikat mit B1 ist dafür ein üblicher Nachweis.',
        'Aufenthalt: Auch für eine Niederlassungserlaubnis werden oft Deutschkenntnisse verlangt. Welche Stufe, sagt Ihnen die Ausländerbehörde.',
      ],
    },
    {
      h2: 'Was die App „DTZ B1 Prüfung: AI Trainer“ macht',
      paragraphs: [
        'Die iPhone-App bereitet auf alle vier Prüfungsteile vor. Sie ist besonders für die Teile gedacht, in denen man ohne Lehrkraft schwer Rückmeldung bekommt: den Brief und das Sprechen.',
      ],
      list: [
        '10 Modelltests für Hören und Lesen im Format der Prüfung.',
        'Brief-Bewertung: Brief mit der Hand schreiben, fotografieren und eine Einschätzung nach den vier Kriterien Inhalt, Kommunikative Gestaltung, Ausdruck und Korrektheit erhalten.',
        'Sprechen mit einem KI-Prüfer: Teil 1 bis 3 üben und Rückmeldung bekommen.',
        'Erklärungen in 11 Sprachen, darunter Türkisch, Arabisch, Ukrainisch, Russisch, Persisch/Dari, Paschtu, Kurmancî, Rumänisch und Tigrinya.',
        'Kostenlos testen: 1 Modelltest, 1 Brief- und 1 Sprechen-Bewertung. Danach Premium wöchentlich (5,99 €) oder als Exam Pass (24,99 € einmalig).',
      ],
    },
  ],
  faq: [
    { q: 'Ist die App eine offizielle DTZ-App?', a: 'Nein. „DTZ B1 Prüfung: AI Trainer“ ist ein unabhängiges Lernangebot von Mehmet Karakaya. Es gibt keine Verbindung zu BAMF, g.a.s.t. oder telc. Die KI-Bewertung ist eine Einschätzung zum Üben, kein Prüfungsergebnis.' },
    { q: 'Gibt es die App auch für Android?', a: 'Im Moment nur für iPhone (ab iOS 17).' },
    { q: 'Wie kann ich einen Kauf wiederherstellen?', a: 'Öffnen Sie in der App den Tab „Ich“ und tippen Sie auf „Käufe wiederherstellen“. Nutzen Sie dieselbe Apple-ID wie beim Kauf.' },
    { q: 'Wie kündige ich das Abo?', a: 'Abos verwalten Sie in den iOS-Einstellungen unter Ihrem Namen → Abonnements. Der Exam Pass ist eine Einmalzahlung und verlängert sich nicht.' },
    { q: 'Werden meine Briefe und Aufnahmen gespeichert?', a: 'Nein. Sie werden nur für die Bewertung an den KI-Dienst geschickt und nicht gespeichert. Details stehen in der Datenschutzerklärung.' },
  ],
  sources: ['bamf', 'gast', 'bgbl', 'stats'],
};

export const pruefung: DtzPageCopy = {
  title: 'DTZ Prüfung B1: Ablauf, Dauer und Aufbau (2026)',
  description: 'Deutsch-Test für Zuwanderer: Hören (≈25 Min.), Lesen (45 Min.), Schreiben (30 Min.) und Sprechen (≈16 Min.). So läuft der DTZ ab – mit Tipps für jeden Teil.',
  eyebrow: 'Deutsch-Test für Zuwanderer',
  h1: 'Der DTZ: Ablauf und Aufbau der Prüfung',
  answer: 'Der DTZ hat einen schriftlichen Teil von 100 Minuten und einen mündlichen Teil von etwa 16 Minuten. Schriftlich lösen Sie 20 Hör-Aufgaben (≈ 25 Min.), 25 Lese-Aufgaben (45 Min.) und schreiben einen Brief oder eine E-Mail (30 Min.). Mündlich sprechen Sie meist mit einer zweiten Person und zwei Prüfenden, ohne Vorbereitungszeit.',
  facts: [
    { value: '20', label: 'Aufgaben im Hören, je 1 Punkt' },
    { value: '25', label: 'Aufgaben im Lesen, je 1 Punkt' },
    { value: '1 von 2', label: 'Schreibaufgaben wählen Sie selbst' },
    { value: '0 Min.', label: 'Vorbereitungszeit im Sprechen' },
  ],
  blocks: [
    {
      h2: 'Die vier Prüfungsteile im Überblick',
      table: {
        head: ['Teil', 'Dauer', 'Was Sie tun'],
        rows: [
          ['Hören', 'ca. 25 Min.', '4 Teile, 20 Aufgaben: Ansagen, Telefonnachrichten, Gespräche, Meinungen. Jeder Text läuft einmal.'],
          ['Lesen', '45 Min.', '5 Teile, 25 Aufgaben mit Alltagstexten: Anzeigen, Briefe, Hinweise, Verzeichnisse.'],
          ['Schreiben', '30 Min.', 'Ein Brief oder eine E-Mail zu einer von zwei Aufgaben, mit vier Inhaltspunkten.'],
          ['Sprechen', 'ca. 16 Min.', 'Sich vorstellen, über eine Erfahrung sprechen, gemeinsam etwas planen.'],
        ],
      },
    },
    {
      h2: 'So läuft der Prüfungstag ab',
      ordered: true,
      list: [
        'Sie bringen einen gültigen Ausweis mit. Handys bleiben aus.',
        'Zuerst kommt der schriftliche Teil: Hören, dann Lesen und Schreiben. Antworten markieren Sie auf dem Antwortbogen.',
        'Der mündliche Teil findet meist am selben Tag oder kurz danach statt, in der Regel als Paarprüfung.',
        'Die Prüfung wird zentral ausgewertet. Sie bekommen ein Zertifikat mit B1 oder A2, oder eine Mitteilung, wenn das Ergebnis unter A2 liegt.',
      ],
    },
    {
      h2: 'Tipps für jeden Teil',
      list: [
        'Hören: Lesen Sie die Aufgabe vor dem Text. Sie hören jeden Text nur einmal, also achten Sie auf Zahlen, Uhrzeiten und Orte.',
        'Lesen: Teilen Sie die 45 Minuten ein (etwa 9 Minuten pro Teil). Bleiben Sie nicht an einer schweren Aufgabe hängen.',
        'Schreiben: Beantworten Sie alle vier Inhaltspunkte. Ein fehlender Punkt kostet mehr als ein Grammatikfehler. Anrede und Gruß nicht vergessen.',
        'Sprechen: Sprechen Sie in ganzen Sätzen und reagieren Sie auf Ihre Partnerin oder Ihren Partner. Fragen stellen zählt auch.',
      ],
    },
  ],
  faq: [
    { q: 'Wie lange dauert der DTZ insgesamt?', a: 'Der schriftliche Teil dauert 100 Minuten, der mündliche etwa 16 Minuten. Mit Pausen und Wartezeit sollten Sie einen halben Tag einplanen.' },
    { q: 'Wer führt den DTZ durch?', a: 'Der DTZ wird im Auftrag des BAMF von der g.a.s.t. betreut und bei zugelassenen Integrationskursträgern abgenommen. Die Auswertung erfolgt zentral nach einheitlichen Standards.' },
    { q: 'Kann ich die Prüfung wiederholen?', a: 'Ja. Unter bestimmten Bedingungen ist eine Wiederholung einmal kostenlos. Fragen Sie Ihren Kursträger, welche Regel für Sie gilt.' },
    { q: 'Wo finde ich offizielle Übungsaufgaben?', a: 'Die g.a.s.t. stellt kostenlose Übungssätze mit Audiodateien bereit (Link unten bei den Quellen).' },
  ],
  sources: ['gast', 'bamf'],
};

export const punkte: DtzPageCopy = {
  title: 'DTZ Punkte: Wann gibt es B1, wann A2? (Tabelle 2026)',
  description: 'DTZ Punktetabelle: Hören und Lesen ab 33 von 45 Punkten B1, Schreiben ab 15 von 20, Sprechen ab 75 von 100. Neue Regel seit 1.11.2026 erklärt.',
  eyebrow: 'DTZ Punkte und Bewertung',
  h1: 'DTZ Punkte: ab wann B1 und ab wann A2?',
  answer: 'Im DTZ gibt es B1 bei mindestens 33 von 45 Punkten in „Hören und Lesen“, 15 von 20 Punkten im „Schreiben“ und 75 von 100 Punkten im „Sprechen“. Das Gesamtergebnis B1 bekommen Sie, wenn Sprechen B1 ist, einer der beiden schriftlichen Teile B1 ist und der andere seit 1. November 2026 mindestens A2 erreicht.',
  facts: [
    { value: '33 / 45', label: 'Hören und Lesen für B1' },
    { value: '15 / 20', label: 'Schreiben für B1' },
    { value: '75 / 100', label: 'Sprechen für B1' },
    { value: '1.11.2026', label: 'neue Regel: kein Teil unter A2 für B1' },
  ],
  blocks: [
    {
      h2: 'Die Punktetabelle',
      table: {
        head: ['Ergebnis', 'Hören und Lesen', 'Schreiben', 'Sprechen'],
        rows: [
          ['B1', '33–45', '15–20', '75–100'],
          ['A2', '20–32', '7–14', '35–74,5'],
          ['unter A2', '0–19', '0–6', '0–34,5'],
        ],
      },
      paragraphs: ['Hören (20 Punkte) und Lesen (25 Punkte) werden zusammengezählt. Schreiben und Sprechen werden getrennt bewertet.'],
    },
    {
      h2: 'So entsteht das Gesamtergebnis',
      list: [
        'Sprechen ist Pflicht: Sie müssen im Sprechen immer die Stufe erreichen, die im Zertifikat stehen soll.',
        'Gesamtergebnis B1: Sprechen B1 + „Hören und Lesen“ B1 oder „Schreiben“ B1 + der übrige Teil mindestens A2.',
        'Gesamtergebnis A2: Sprechen A2 + mindestens einer der beiden schriftlichen Teile A2.',
        'Unter A2 gibt es kein Zertifikat, sondern nur eine Mitteilung über das Ergebnis.',
      ],
    },
    {
      h2: 'Was hat sich am 1. November 2026 geändert?',
      paragraphs: [
        'Bis Ende Oktober 2026 reichte für B1 das Sprechen auf B1 und ein schriftlicher Teil auf B1. Der dritte Teil durfte beliebig schwach sein. Manche Prüflinge haben deshalb den Brief gar nicht geschrieben.',
        'Mit der Änderung der Integrationskurstestverordnung (BGBl. 2026 I Nr. 306, gültig seit 1. November 2026) muss der verbleibende Teil mindestens A2 erreichen. Für den Brief heißt das: mindestens 7 von 20 Punkten.',
      ],
    },
    {
      h2: 'Beispiele',
      table: {
        head: ['Sprechen', 'Hören und Lesen', 'Schreiben', 'Gesamt'],
        rows: [
          ['80 (B1)', '35 (B1)', '9 (A2)', 'B1'],
          ['78 (B1)', '28 (A2)', '16 (B1)', 'B1'],
          ['80 (B1)', '38 (B1)', '4 (unter A2)', 'A2 (seit 1.11.2026)'],
          ['70 (A2)', '40 (B1)', '18 (B1)', 'A2'],
        ],
      },
    },
  ],
  faq: [
    { q: 'Wie viele Punkte brauche ich im DTZ für B1?', a: 'Sprechen mindestens 75 von 100, dazu entweder Hören und Lesen mindestens 33 von 45 oder Schreiben mindestens 15 von 20. Der jeweils andere schriftliche Teil braucht seit 1. November 2026 mindestens A2 (20 bzw. 7 Punkte).' },
    { q: 'Kann ich mit A2 im Sprechen trotzdem B1 bekommen?', a: 'Nein. Das Sprechen muss immer die Stufe des Gesamtergebnisses erreichen. Mit Sprechen A2 ist das Gesamtergebnis höchstens A2.' },
    { q: 'Reicht B1 im DTZ für die Einbürgerung?', a: 'Für den Sprachnachweis bei der Einbürgerung wird B1 verlangt, und ein DTZ-Zertifikat mit B1 ist dafür ein üblicher Nachweis. Zusätzlich brauchen Sie den bestandenen Einbürgerungstest. Was im Einzelfall gilt, entscheidet die Einbürgerungsbehörde.' },
    { q: 'Wie wird der Brief bewertet?', a: 'Nach vier Kriterien: Kommunikative Gestaltung, Ausdruck, Korrektheit und Inhalt. Zusammen gibt es höchstens 20 Punkte.' },
  ],
  sources: ['gast', 'bgbl', 'bamf', 'einbuergerung'],
};

export const brief: DtzPageCopy = {
  title: 'DTZ Brief Beispiele B1: Leitpunkte, Muster & Redemittel',
  description: 'DTZ Brief schreiben: drei Beispiel-Briefe (Krankmeldung, Termin verschieben, Beschwerde), vier Leitpunkte, Redemittel und die 4 Bewertungskriterien.',
  eyebrow: 'DTZ Schreiben',
  h1: 'DTZ Brief: Beispiele, Leitpunkte und Redemittel für B1',
  answer: 'Im DTZ schreiben Sie in 30 Minuten einen Brief oder eine E-Mail. Sie wählen eine von zwei Aufgaben und müssen alle vier Inhaltspunkte (Leitpunkte) beantworten. Bewertet werden Kommunikative Gestaltung, Ausdruck, Korrektheit und Inhalt; für B1 brauchen Sie mindestens 15 von 20 Punkten.',
  facts: [
    { value: '30 Min.', label: 'Zeit für den Brief' },
    { value: '4', label: 'Leitpunkte, alle müssen vorkommen' },
    { value: '15 / 20', label: 'Punkte für B1' },
    { value: '7 / 20', label: 'mindestens nötig seit 1.11.2026' },
  ],
  blocks: [
    {
      h2: 'Der Aufbau, der immer funktioniert',
      ordered: true,
      list: [
        'Ort und Datum oben rechts (z. B. „Köln, 16.12.2026“).',
        'Betreff in einer Zeile (z. B. „Betreff: Abmeldung vom Kurs“).',
        'Anrede: „Sehr geehrte Frau …,“ / „Sehr geehrter Herr …,“ oder „Liebe …,“ bei Bekannten.',
        'Einleitung: ein Satz, warum Sie schreiben.',
        'Vier Sätze oder kurze Absätze für die vier Leitpunkte, in der Reihenfolge der Aufgabe.',
        'Schluss: eine Bitte oder ein Dank („Ich freue mich auf Ihre Antwort.“).',
        'Gruß und Name: „Mit freundlichen Grüßen“ oder „Viele Grüße“.',
      ],
    },
    {
      h2: 'Beispiel 1: Krankmeldung an die Kursleiterin',
      paragraphs: ['Eigene Übungsaufgabe: Sie sind krank und können morgen nicht zum Deutschkurs kommen. Schreiben Sie Ihrer Kursleiterin. Leitpunkte: Grund, wie lange, Hausaufgaben, Bitte um Unterlagen.'],
      examples: [
        {
          title: 'Musterbrief (formell)',
          lines: [
            'Hamburg, 16.12.2026',
            'Betreff: Krankmeldung',
            'Sehr geehrte Frau Becker,',
            'leider kann ich morgen nicht zum Kurs kommen, weil ich Fieber habe und mein Arzt mich krankgeschrieben hat.',
            'Der Arzt sagt, dass ich bis Freitag zu Hause bleiben muss. Am Montag bin ich wieder im Kurs.',
            'Die Hausaufgaben für diese Woche mache ich zu Hause und bringe sie am Montag mit.',
            'Könnten Sie mir bitte die Arbeitsblätter per E-Mail schicken? Dann verpasse ich nicht zu viel.',
            'Vielen Dank für Ihr Verständnis.',
            'Mit freundlichen Grüßen',
            'Amira Haddad',
          ],
          note: 'Jeder Leitpunkt steht in einem eigenen Satz. So sehen die Prüfenden sofort, dass nichts fehlt.',
        },
      ],
    },
    {
      h2: 'Beispiel 2: Termin verschieben',
      paragraphs: ['Eigene Übungsaufgabe: Sie haben einen Termin beim Bürgeramt, können aber nicht kommen. Leitpunkte: Termin, Grund, neuer Terminvorschlag, Frage nach Unterlagen.'],
      examples: [
        {
          title: 'Muster-E-Mail',
          lines: [
            'Betreff: Termin am 8. Januar – Bitte um neuen Termin',
            'Sehr geehrte Damen und Herren,',
            'ich habe am 8. Januar um 10 Uhr einen Termin für die Anmeldung meiner Wohnung.',
            'Leider muss ich an diesem Tag arbeiten, weil meine Kollegin im Urlaub ist.',
            'Ist ein Termin in der folgenden Woche möglich? Am besten passt mir Dienstag oder Donnerstag am Nachmittag.',
            'Außerdem habe ich eine Frage: Muss ich den Mietvertrag mitbringen oder reicht die Wohnungsgeberbestätigung?',
            'Ich danke Ihnen im Voraus.',
            'Mit freundlichen Grüßen',
            'Oleksandr Melnyk',
          ],
        },
      ],
    },
    {
      h2: 'Beispiel 3: Beschwerde an die Hausverwaltung',
      paragraphs: ['Eigene Übungsaufgabe: In Ihrer Wohnung funktioniert die Heizung nicht. Leitpunkte: Problem, seit wann, Folgen, was Sie erwarten.'],
      examples: [
        {
          title: 'Musterbrief',
          lines: [
            'Sehr geehrte Damen und Herren,',
            'ich wohne in der Lindenstraße 12, 2. Stock links. Seit Montag funktioniert in meiner Wohnung die Heizung nicht mehr.',
            'Ich habe den Hausmeister schon zweimal angerufen, aber bis heute ist niemand gekommen.',
            'Es ist sehr kalt in der Wohnung, und meine kleine Tochter ist schon erkältet.',
            'Bitte schicken Sie so schnell wie möglich einen Techniker. Ich bin jeden Tag ab 15 Uhr zu Hause.',
            'Mit freundlichen Grüßen',
            'Ahmet Yılmaz',
          ],
        },
      ],
    },
    {
      h2: 'Redemittel, die zu fast jeder Aufgabe passen',
      list: [
        'Grund nennen: „…, weil …“, „Der Grund ist, dass …“',
        'Bitten: „Könnten Sie bitte …?“, „Ich möchte Sie bitten, …“',
        'Vorschlag machen: „Wäre es möglich, …?“, „Ich schlage vor, dass …“',
        'Sich entschuldigen: „Es tut mir leid, dass …“, „Entschuldigen Sie bitte, dass …“',
        'Fragen: „Ich habe noch eine Frage: …“, „Können Sie mir sagen, ob …?“',
        'Schluss: „Ich freue mich auf Ihre Antwort.“, „Vielen Dank im Voraus.“',
      ],
    },
    {
      h2: 'Die vier Bewertungskriterien',
      list: [
        'Inhalt: Sind alle vier Leitpunkte beantwortet und passt der Text zur Aufgabe?',
        'Kommunikative Gestaltung: Gibt es Anrede, Einleitung, Schluss und Gruß? Hängen die Sätze logisch zusammen?',
        'Ausdruck: Benutzen Sie passende und abwechslungsreiche Wörter?',
        'Korrektheit: Wie stark stören Fehler in Grammatik und Rechtschreibung das Verständnis?',
      ],
    },
  ],
  faq: [
    { q: 'Wie lang muss der DTZ-Brief sein?', a: 'Eine feste Wortzahl gibt es nicht. Wichtig ist, dass alle vier Leitpunkte vorkommen. In der Praxis sind das meist 8 bis 12 Sätze.' },
    { q: 'Was passiert, wenn ich einen Leitpunkt vergesse?', a: 'Dann verlieren Sie vor allem Punkte beim Inhalt. Haken Sie die Leitpunkte deshalb vor dem Abgeben einzeln ab.' },
    { q: 'Formell oder informell?', a: 'Das hängt von der Aufgabe ab. An Ämter, Vermieter oder Lehrkräfte schreiben Sie formell („Sie“), an Freunde informell („du“). Bleiben Sie im ganzen Brief bei einer Form.' },
    { q: 'Darf ich einen Brief auswendig lernen?', a: 'Auswendig gelernte Texte passen selten genau zur Aufgabe. Lernen Sie lieber Aufbau und Redemittel und üben Sie mit neuen Aufgaben.' },
  ],
  sources: ['gast', 'bgbl'],
};

export const sprechen: DtzPageCopy = {
  title: 'DTZ Sprechen Teil 1, 2, 3: Fragen, Beispiele & Redemittel',
  description: 'DTZ Sprechen B1: Teil 1 sich vorstellen, Teil 2 über Erfahrungen sprechen, Teil 3 gemeinsam planen. Typische Fragen, Beispielantworten und Redemittel.',
  eyebrow: 'DTZ Sprechen',
  h1: 'DTZ Sprechen: Teil 1, 2 und 3 mit typischen Fragen',
  answer: 'Die mündliche DTZ-Prüfung dauert etwa 16 Minuten, meist zu zweit, ohne Vorbereitungszeit. In Teil 1 stellen Sie sich vor, in Teil 2 sprechen Sie über ein Alltagsthema und eigene Erfahrungen, in Teil 3 planen Sie mit Ihrem Partner etwas gemeinsam. Für B1 brauchen Sie mindestens 75 von 100 Punkten.',
  facts: [
    { value: '≈ 16 Min.', label: 'Dauer der mündlichen Prüfung' },
    { value: '2', label: 'Prüfende: eine Person führt das Gespräch, eine bewertet' },
    { value: '75 / 100', label: 'Punkte für B1' },
    { value: '4', label: 'Kriterien: Aussprache, Korrektheit, Ausdruck, Aufgabenbewältigung' },
  ],
  blocks: [
    {
      h2: 'Teil 1: Sich vorstellen',
      paragraphs: ['Sie erzählen etwas über sich. Danach stellen die Prüfenden Nachfragen. Typische Themen: Name, Herkunft, Wohnort, Familie, Arbeit oder Ausbildung, Sprachen, Hobbys, Pläne.'],
      list: [
        'Woher kommen Sie und seit wann leben Sie in Deutschland?',
        'Was haben Sie in Ihrem Heimatland beruflich gemacht?',
        'Warum lernen Sie Deutsch? Was möchten Sie später machen?',
        'Wie sieht ein normaler Tag bei Ihnen aus?',
      ],
      examples: [
        {
          title: 'Beispielantwort (Anfang)',
          lines: [
            'Ich heiße Fatima und komme aus Syrien. Seit drei Jahren wohne ich mit meinem Mann und zwei Kindern in Dortmund.',
            'In Syrien habe ich als Schneiderin gearbeitet. Hier möchte ich gern eine Ausbildung im Einzelhandel machen.',
            'Deutsch lerne ich, weil ich mit den Lehrern meiner Kinder selbst sprechen möchte.',
          ],
        },
      ],
    },
    {
      h2: 'Teil 2: Über Erfahrungen sprechen',
      paragraphs: ['Es geht um ein Alltagsthema, zum Beispiel Einkaufen, Wohnen, Arbeit, Gesundheit oder Freizeit, oft mit einem Bild als Ausgangspunkt. Sie beschreiben kurz, was Sie sehen, und erzählen dann von Ihren eigenen Erfahrungen. Danach sprechen Sie mit den Prüfenden darüber.'],
      list: [
        'Bild beschreiben: „Auf dem Bild sehe ich …“, „Im Vordergrund / Im Hintergrund …“, „Ich glaube, die Frau …“',
        'Erfahrung erzählen: „Das kenne ich. Als ich nach Deutschland gekommen bin, …“',
        'Vergleichen: „In meinem Heimatland ist das anders, dort …“',
        'Meinung: „Ich finde es gut, dass …“, „Meiner Meinung nach …“',
      ],
    },
    {
      h2: 'Teil 3: Gemeinsam etwas planen',
      paragraphs: ['Sie und Ihr Partner planen zusammen eine Aktivität, zum Beispiel ein Fest im Kurs, einen Ausflug oder einen Umzug für eine Bekannte. Sie machen Vorschläge, reagieren auf die Vorschläge des Partners und einigen sich.'],
      list: [
        'Vorschlag: „Wie wäre es, wenn wir …?“, „Ich schlage vor, dass …“',
        'Zustimmen: „Gute Idee!“, „Einverstanden, das machen wir so.“',
        'Ablehnen mit Grund: „Das ist schwierig, weil …“, „Lieber nicht, denn …“',
        'Einigung: „Also, ich kaufe die Getränke und du …“, „Dann treffen wir uns um …“',
      ],
      examples: [
        {
          title: 'Kurzer Beispieldialog',
          lines: [
            'A: Wir wollen am Freitag ein Abschiedsfest im Kurs machen. Wann sollen wir anfangen?',
            'B: Wie wäre es um 12 Uhr, nach dem Unterricht?',
            'A: Gute Idee. Und wer bringt das Essen mit?',
            'B: Ich kann einen Kuchen backen. Kannst du Getränke kaufen?',
            'A: Ja, das mache ich. Wir brauchen auch Teller und Becher.',
            'B: Dann frage ich die Kursleiterin, ob wir Geschirr von der Schule nehmen dürfen.',
          ],
        },
      ],
    },
    {
      h2: 'So holen Sie mehr Punkte',
      list: [
        'Antworten Sie in ganzen Sätzen und begründen Sie mit „weil“ oder „denn“.',
        'Stellen Sie Ihrem Partner Fragen. Gesprächsführung gehört zur Aufgabenbewältigung.',
        'Wenn Sie etwas nicht verstehen: „Können Sie die Frage bitte wiederholen?“ Nachfragen ist erlaubt.',
        'Üben Sie laut, am besten mit Aufnahme. Dann hören Sie selbst, wo Sie stocken.',
      ],
    },
  ],
  faq: [
    { q: 'Habe ich im DTZ Sprechen Vorbereitungszeit?', a: 'Nein. Eine Vorbereitungszeit ist nicht vorgesehen. Sie sprechen direkt zur Aufgabe.' },
    { q: 'Muss ich die Prüfung mit einem Partner machen?', a: 'In der Regel ja, als Paarprüfung. Nur in Ausnahmen gibt es eine Einzelprüfung.' },
    { q: 'Warum ist Sprechen so wichtig?', a: 'Weil das Sprechen immer die Stufe des Gesamtergebnisses erreichen muss. Ohne B1 im Sprechen gibt es kein B1 im Zertifikat.' },
    { q: 'Wie kann ich ohne Partner üben?', a: 'Nehmen Sie sich mit dem Handy auf oder üben Sie mit einem KI-Prüfer, zum Beispiel in der App „DTZ B1 Prüfung: AI Trainer“.' },
  ],
  sources: ['gast', 'bamf'],
};

export const guides: Record<DtzGuideKey, DtzPageCopy> = { vorbereitung: vorbereitung.de, pruefung, punkte, brief, sprechen };
