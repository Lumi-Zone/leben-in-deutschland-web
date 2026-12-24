import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/data/dtz/examDates.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { DTZ_EXAM_DATES_2027: dates, addDays, estimatedResultsAtBamf } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`
);
const weekday = (iso) => new Date(`${iso}T00:00:00Z`).getUTCDay();

test('every exam ends on a Saturday and registration closes 21 days earlier', () => {
  assert.equal(dates.length, 25);
  for (const { first, last, deadline } of dates) {
    assert.equal(weekday(last), 6, last);
    assert.equal(addDays(last, -21), deadline, last);
    // Good Friday 2027 is 26 March, so that exam has only one day.
    assert.equal(first, last === '2027-03-27' ? last : addDays(last, -1), last);
  }
});

test('exams follow each other every two weeks', () => {
  dates.slice(1).forEach(({ last }, index) => assert.equal(last, addDays(dates[index].last, 14)));
});

test('the estimated BAMF date is two and a half weeks after the exam', () => {
  assert.equal(estimatedResultsAtBamf(dates[0]), '2027-02-02');
});
