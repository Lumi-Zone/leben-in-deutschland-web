import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/utils/dtzScore.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { calculateDtzResult, dtzLevel, parseDtzPoints } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`
);
const result = (hoerenLesen, schreiben, sprechen) => calculateDtzResult({ hoerenLesen, schreiben, sprechen });

test('level boundaries match the g.a.s.t. table', () => {
  const table = { hoerenLesen: [19, 20, 32, 33], schreiben: [6, 7, 14, 15], sprechen: [34.5, 35, 74.5, 75] };
  for (const [part, values] of Object.entries(table)) {
    assert.deepEqual(values.map((value) => dtzLevel(part, value)), ['below', 'A2', 'A2', 'B1'], part);
  }
});

test('all 27 level combinations follow § 10 IntTestV and the handbook', () => {
  const points = { hoerenLesen: { B1: 33, A2: 20, below: 0 }, schreiben: { B1: 15, A2: 7, below: 0 }, sprechen: { B1: 75, A2: 35, below: 0 } };
  const b1 = new Set(['B1 B1 B1', 'B1 A2 B1', 'A2 B1 B1']);
  const levels = ['B1', 'A2', 'below'];
  for (const hl of levels) for (const s of levels) for (const sp of levels) {
    const expected = b1.has(`${hl} ${s} ${sp}`) ? 'B1' : sp !== 'below' && (hl !== 'below' || s !== 'below') ? 'A2' : 'below';
    const actual = result(points.hoerenLesen[hl], points.schreiben[s], points.sprechen[sp]);
    assert.equal(actual.overall, expected, `${hl} ${s} ${sp}`);
    assert.equal(actual.lostByNewRule, sp === 'B1' && ['B1 below', 'below B1'].includes(`${hl} ${s}`), `${hl} ${s} ${sp}`);
  }
});

test('adding the missing points always gives B1, and B1 has nothing missing', () => {
  for (let hl = 0; hl <= 45; hl++) for (let s = 0; s <= 20; s++) for (let sp = 0; sp <= 100; sp += 2.5) {
    const { overall, missing } = result(hl, s, sp);
    assert.equal(Object.keys(missing).length === 0, overall === 'B1');
    const next = result(hl + (missing.hoerenLesen ?? 0), s + (missing.schreiben ?? 0), sp + (missing.sprechen ?? 0));
    assert.equal(next.overall, 'B1', `${hl}/${s}/${sp}`);
  }
});

test('the shortest path is suggested', () => {
  assert.deepEqual(result(38, 4, 80).missing, { schreiben: 3 });
  assert.deepEqual(result(31, 9, 80).missing, { hoerenLesen: 2 });
  assert.deepEqual(result(21, 14, 74.5).missing, { schreiben: 1, sprechen: 0.5 });
});

test('input accepts commas and Arabic or Persian digits and rejects impossible points', () => {
  assert.equal(parseDtzPoints(' 74,5 ', 'sprechen'), 74.5);
  assert.equal(parseDtzPoints('٣٣', 'hoerenLesen'), 33);
  assert.equal(parseDtzPoints('۷۴٫۵', 'sprechen'), 74.5);
  assert.equal(parseDtzPoints('0', 'schreiben'), 0);
  for (const [raw, part] of [['', 'schreiben'], ['21', 'schreiben'], ['-1', 'schreiben'], ['7.5', 'schreiben'], ['46', 'hoerenLesen'], ['80.3', 'sprechen'], ['abc', 'sprechen'], ['1e1', 'sprechen']]) {
    assert.equal(parseDtzPoints(raw, part), null, `${part}: ${raw}`);
  }
});
