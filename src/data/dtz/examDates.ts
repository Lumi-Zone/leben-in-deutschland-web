export interface DtzExamDate {
  /** First and last exam day (Friday and Saturday; one day only before Easter). ISO dates. */
  first: string;
  last: string;
  /** Last day on which the exam centre can register participants. */
  deadline: string;
}

/** g.a.s.t., DTZ-Terminkarte 2027 (DTZ_SOURCES.termine), checked on 24 December 2026. */
export const DTZ_EXAM_DATES_2027: DtzExamDate[] = [
  { first: '2027-01-15', last: '2027-01-16', deadline: '2026-12-26' },
  { first: '2027-01-29', last: '2027-01-30', deadline: '2027-01-09' },
  { first: '2027-02-12', last: '2027-02-13', deadline: '2027-01-23' },
  { first: '2027-02-26', last: '2027-02-27', deadline: '2027-02-06' },
  { first: '2027-03-12', last: '2027-03-13', deadline: '2027-02-20' },
  { first: '2027-03-27', last: '2027-03-27', deadline: '2027-03-06' },
  { first: '2027-04-09', last: '2027-04-10', deadline: '2027-03-20' },
  { first: '2027-04-23', last: '2027-04-24', deadline: '2027-04-03' },
  { first: '2027-05-07', last: '2027-05-08', deadline: '2027-04-17' },
  { first: '2027-05-21', last: '2027-05-22', deadline: '2027-05-01' },
  { first: '2027-06-04', last: '2027-06-05', deadline: '2027-05-15' },
  { first: '2027-06-18', last: '2027-06-19', deadline: '2027-05-29' },
  { first: '2027-07-02', last: '2027-07-03', deadline: '2027-06-12' },
  { first: '2027-07-16', last: '2027-07-17', deadline: '2027-06-26' },
  { first: '2027-07-30', last: '2027-07-31', deadline: '2027-07-10' },
  { first: '2027-08-13', last: '2027-08-14', deadline: '2027-07-24' },
  { first: '2027-08-27', last: '2027-08-28', deadline: '2027-08-07' },
  { first: '2027-09-10', last: '2027-09-11', deadline: '2027-08-21' },
  { first: '2027-09-24', last: '2027-09-25', deadline: '2027-09-04' },
  { first: '2027-10-08', last: '2027-10-09', deadline: '2027-09-18' },
  { first: '2027-10-22', last: '2027-10-23', deadline: '2027-10-02' },
  { first: '2027-11-05', last: '2027-11-06', deadline: '2027-10-16' },
  { first: '2027-11-19', last: '2027-11-20', deadline: '2027-10-30' },
  { first: '2027-12-03', last: '2027-12-04', deadline: '2027-11-13' },
  { first: '2027-12-17', last: '2027-12-18', deadline: '2027-11-27' },
];

export function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** g.a.s.t. usually sends results to BAMF two and a half weeks after the exam. An estimate, not a promise. */
export const estimatedResultsAtBamf = (date: DtzExamDate): string => addDays(date.last, 17);
