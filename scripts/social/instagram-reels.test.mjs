import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs/promises';
import { REEL_SLOTS, TOPIC_TAGS, currentReelSlot, emptyReelState, planNextReel, reelCalendar, reelCaption } from './instagram-reels-core.mjs';

const questions = JSON.parse(await fs.readFile(new URL('../video/questions.de.json', import.meta.url), 'utf8'));
const catalogue = JSON.parse(await fs.readFile(new URL('../../src/data/questions.json', import.meta.url), 'utf8'));
const thema = id => catalogue.find(item => Number(item.id) === id && item.type === 'General').thema;
const questionById = id => questions.find(question => question.id === id);

test('every catalogue topic has a hashtag', () => {
  for (const question of questions) assert.ok(TOPIC_TAGS[thema(question.id)], `Frage ${question.id}`);
});

test('all 300 captions fit Instagram limits', () => {
  for (const question of questions) {
    const caption = reelCaption(question, thema(question.id));
    assert.ok(caption.length <= 2200, `Frage ${question.id}`);
    assert.ok(caption.match(/#\S+/g).length <= 5, `Frage ${question.id}`);
  }
});

test('the caption starts with the question and hides the solution', () => {
  const caption = reelCaption(questionById(100), 'Sozialsystem');
  assert.ok(caption.startsWith('Was gehört nicht zur gesetzlichen Sozialversicherung?\n'));
  assert.ok(caption.includes('A) die Lebensversicherung'));
  assert.ok(caption.includes('Frage 100 von 300'));
  assert.ok(caption.endsWith('#sozialsystem'));
  assert.doesNotMatch(caption, /Richtig|Lösung:/);
  assert.doesNotMatch(caption, /https?:|#shorts/);
});

test('picture answers are not listed as Bild 1 to 4', () => {
  const caption = reelCaption(questionById(21), thema(21));
  assert.ok(caption.includes('Die vier Antworten sehen Sie im Video.'));
  assert.doesNotMatch(caption, /A\) Bild 1/);
});

test('an unknown topic stops the pack instead of dropping the hashtag', () => {
  assert.throws(() => reelCaption(questionById(1), 'Unbekannt'), /No hashtag/);
});

test('42 Reels fill 14 days of three slots, across a month end', () => {
  const calendar = reelCalendar(questions.slice(0, 42), '2026-11-20');
  assert.equal(calendar[0].time, REEL_SLOTS[0]);
  assert.equal(calendar[0].date, '2026-11-20');
  assert.equal(calendar[2].time, '18:00');
  assert.equal(calendar[3].date, '2026-11-21');
  assert.equal(calendar.at(-1).date, '2026-12-03');
  assert.equal(calendar.at(-1).question.id, 42);
});

const queue = (state, now) => planNextReel({ state, ids: [1, 2, 3], startDate: '2026-11-04', now: new Date(now) });
const posted = (...ids) => ({ ...emptyReelState(), posts: ids.map(id => ({ id, slot: `2026-11-02 12:00` })) });

test('a slot stays open for an hour in Berlin time, across daylight saving', () => {
  assert.equal(currentReelSlot(new Date('2026-11-04T08:05:00Z')), '2026-11-04 09:00');
  assert.equal(currentReelSlot(new Date('2026-11-04T09:00:00Z')), '2026-11-04 09:00');
  assert.equal(currentReelSlot(new Date('2026-11-04T09:01:00Z')), null);
  assert.equal(currentReelSlot(new Date('2026-07-01T07:10:00Z')), '2026-07-01 09:00');
});

test('the queue publishes the next Reel in the current slot', () => {
  assert.deepEqual(queue(posted(1), '2026-11-04T08:04:00Z'), { status: 'ready', slot: '2026-11-04 09:00', id: 2 });
});

test('the queue waits for the start date and for a slot', () => {
  assert.deepEqual(queue(posted(1), '2026-11-03T08:00:00Z'), { status: 'skip', reason: 'before-start' });
  assert.deepEqual(queue(posted(1), '2026-11-04T10:00:00Z'), { status: 'skip', reason: 'outside-slot' });
});

test('one slot never gets two Reels', () => {
  const state = { ...emptyReelState(), posts: [{ id: 1, slot: '2026-11-04 09:00' }] };
  assert.deepEqual(queue(state, '2026-11-04T08:30:00Z'), { status: 'skip', reason: 'slot-used' });
});

test('an unresolved publication blocks the queue', () => {
  const state = { ...posted(1), inFlight: { id: 2, startedAt: '2026-11-04T08:04:00Z' } };
  assert.equal(queue(state, '2026-11-04T12:04:00Z').status, 'blocked');
});

test('the queue ends after the last Reel', () => {
  assert.deepEqual(queue(posted(1, 2, 3), '2026-11-04T08:04:00Z'), { status: 'complete' });
});

test('the calendar needs a valid start date', () => {
  assert.throws(() => reelCalendar(questions.slice(0, 1), '04.11.2026'), /start date/);
});
