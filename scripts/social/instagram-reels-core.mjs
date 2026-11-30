// Captions, the posting calendar and the publishing queue for the question Reels.
// Captions never mark the right answer: the video reveals it at the end.
import { berlinDate, berlinMinutes } from './daily-question-core.mjs';

const CATALOG_STAND = '07.05.2025';
const LETTERS = ['A', 'B', 'C', 'D'];
const BASE_TAGS = ['#einbürgerungstest', '#lebenindeutschland', '#einbürgerung', '#deutschlernen'];

export const REEL_SLOTS = ['09:00', '13:00', '18:00'];
// A run this late still uses its slot. Later runs are dropped, so a Mac waking
// up never posts a burst of missed Reels.
export const REEL_GRACE_MINUTES = 60;

// Instagram allows five hashtags per post: the four above plus one for the topic.
export const TOPIC_TAGS = {
  'Recht und Alltag': '#alltagindeutschland',
  'Wichtige Stationen nach 1945': '#deutschegeschichte',
  Verfassungsorgane: '#politik',
  'Wahlen und Beteiligung': '#wahlen',
  Grundrechte: '#grundrechte',
  Verfassungsprinzipien: '#grundgesetz',
  'Deutschland in Europa': '#europa',
  'Der Nationalsozialismus und seine Folgen': '#deutschegeschichte',
  Wiedervereinigung: '#wiedervereinigung',
  Kommune: '#kommune',
  Sozialsystem: '#sozialsystem',
  Föderalismus: '#föderalismus',
  Pflichten: '#pflichten',
  Parteien: '#parteien',
  Bildung: '#bildung',
  Staatssymbole: '#deutschland',
  'Religiöse Vielfalt': '#religion',
  'Aufgaben des Staates': '#politik',
  Migrationsgeschichte: '#migration',
  'Interkulturelles Zusammenleben': '#integration',
};

export function reelCaption(question, thema) {
  const topicTag = TOPIC_TAGS[thema];
  if (!topicTag) throw new Error(`No hashtag for topic: ${thema}`);
  const pictureAnswers = question.options.every(option => /^Bild \d$/.test(option));
  return [
    question.question,
    '',
    ...(pictureAnswers ? ['Die vier Antworten sehen Sie im Video.'] : question.options.map((option, index) => `${LETTERS[index]}) ${option}`)),
    '',
    'Was ist Ihre Antwort? Schreiben Sie A, B, C oder D in die Kommentare. Die Lösung sehen Sie am Ende des Videos.',
    '',
    `Frage ${question.id} von 300 aus dem Einbürgerungstest 2026 (Test „Leben in Deutschland“).`,
    'Alle 300 Fragen kostenlos üben: Link im Profil.',
    '',
    `Quelle: BAMF-Gesamtfragenkatalog, Stand ${CATALOG_STAND}`,
    '',
    [...BASE_TAGS, topicTag].join(' '),
  ].join('\n');
}

export function emptyReelState() {
  return { version: 1, posts: [], inFlight: null };
}

export function currentReelSlot(now = new Date(), slots = REEL_SLOTS) {
  const minutes = berlinMinutes(now);
  const time = slots.find(slot => {
    const [hour, minute] = slot.split(':').map(Number);
    const late = minutes - (hour * 60 + minute);
    return late >= 0 && late <= REEL_GRACE_MINUTES;
  });
  return time ? `${berlinDate(now)} ${time}` : null;
}

// What the queue may do right now. An unresolved publication blocks everything:
// the Reel may already be live, so it is never published a second time.
export function planNextReel({ state, ids, startDate, now = new Date() }) {
  if (state.inFlight) return { status: 'blocked', reason: `Frage ${state.inFlight.id} is unresolved since ${state.inFlight.startedAt}.` };
  const id = ids.find(candidate => !state.posts.some(post => post.id === candidate));
  if (!id) return { status: 'complete' };
  if (berlinDate(now) < startDate) return { status: 'skip', reason: 'before-start' };
  const slot = currentReelSlot(now);
  if (!slot) return { status: 'skip', reason: 'outside-slot' };
  if (state.posts.some(post => post.slot === slot)) return { status: 'skip', reason: 'slot-used' };
  return { status: 'ready', slot, id };
}

// Pairs the questions, in order, with consecutive publishing slots.
export function reelCalendar(questions, startDate, slots = REEL_SLOTS) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate || '')) throw new Error('A start date like 2026-11-04 is required.');
  const [year, month, day] = startDate.split('-').map(Number);
  return questions.map((question, index) => ({
    question,
    date: new Date(Date.UTC(year, month - 1, day + Math.floor(index / slots.length))).toISOString().slice(0, 10),
    time: slots[index % slots.length],
  }));
}
