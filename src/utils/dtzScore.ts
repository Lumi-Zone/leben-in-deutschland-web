/**
 * DTZ result rules, used by the score calculator on /[lang]/dtz/punkte/.
 * Thresholds: g.a.s.t., "Der DTZ auf einen Blick". Overall B1: § 10 Abs. 1 IntTestV
 * as in force since 1 November 2026. Overall A2: DTZ-Prüfungshandbuch, chapter 7.2.
 */
export type DtzLevel = 'B1' | 'A2' | 'below';
export type DtzPart = 'hoerenLesen' | 'schreiben' | 'sprechen';
export type DtzPoints = Record<DtzPart, number>;

export const DTZ_LIMITS: Record<DtzPart, { max: number; a2: number; b1: number; step: number }> = {
  hoerenLesen: { max: 45, a2: 20, b1: 33, step: 1 },
  schreiben: { max: 20, a2: 7, b1: 15, step: 1 },
  // Two examiners are averaged, so half points are possible.
  sprechen: { max: 100, a2: 35, b1: 75, step: 0.5 },
};

export interface DtzResult {
  levels: Record<DtzPart, DtzLevel>;
  overall: DtzLevel;
  /** B1 under the rule that applied until 31 October 2026, but not any more. */
  lostByNewRule: boolean;
  /** Points still missing for an overall B1, on the shortest path. Empty at B1. */
  missing: Partial<DtzPoints>;
}

/** Accepts decimal commas and Arabic or Persian digits. Returns null if the value is not possible. */
export function parseDtzPoints(raw: string, part: DtzPart): number | null {
  const text = raw
    .trim()
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[,٫]/g, '.');
  if (!/^\d+(\.\d+)?$/.test(text)) return null;
  const value = Number(text);
  const { max, step } = DTZ_LIMITS[part];
  return value <= max && Number.isInteger(value / step) ? value : null;
}

export function dtzLevel(part: DtzPart, points: number): DtzLevel {
  const { a2, b1 } = DTZ_LIMITS[part];
  if (points >= b1) return 'B1';
  return points >= a2 ? 'A2' : 'below';
}

function missingForB1(points: DtzPoints): Partial<DtzPoints> {
  const gap = (part: DtzPart, target: 'a2' | 'b1') => Math.max(0, DTZ_LIMITS[part][target] - points[part]);
  const paths = [
    { hoerenLesen: gap('hoerenLesen', 'b1'), schreiben: gap('schreiben', 'a2') },
    { hoerenLesen: gap('hoerenLesen', 'a2'), schreiben: gap('schreiben', 'b1') },
  ];
  // Compare as a share of each part's maximum: 3 letter points weigh more than 3 of 45.
  const effort = (path: (typeof paths)[number]) =>
    path.hoerenLesen / DTZ_LIMITS.hoerenLesen.max + path.schreiben / DTZ_LIMITS.schreiben.max;
  const written = effort(paths[0]) <= effort(paths[1]) ? paths[0] : paths[1];
  const all: DtzPoints = { sprechen: gap('sprechen', 'b1'), ...written };
  return Object.fromEntries(Object.entries(all).filter(([, value]) => value > 0));
}

export function calculateDtzResult(points: DtzPoints): DtzResult {
  const levels = {
    hoerenLesen: dtzLevel('hoerenLesen', points.hoerenLesen),
    schreiben: dtzLevel('schreiben', points.schreiben),
    sprechen: dtzLevel('sprechen', points.sprechen),
  };
  const written = [levels.hoerenLesen, levels.schreiben];
  const oldRuleB1 = levels.sprechen === 'B1' && written.includes('B1');
  const isB1 = oldRuleB1 && !written.includes('below');
  const isA2 = levels.sprechen !== 'below' && written.some((level) => level !== 'below');
  return {
    levels,
    overall: isB1 ? 'B1' : isA2 ? 'A2' : 'below',
    lostByNewRule: oldRuleB1 && !isB1,
    missing: isB1 ? {} : missingForB1(points),
  };
}
