import { dayKey, goalStreak, streakFromDays } from '../stats';

const DAY = 86_400_000;
const now = new Date(2026, 10, 3, 18, 0).getTime();
const days = (...offsets: number[]) => new Set(offsets.map((o) => dayKey(now - o * DAY)));

describe('Lernserie', () => {
  it('zählt aufeinanderfolgende Tage bis heute', () => {
    expect(streakFromDays(days(0, 1, 2), now)).toBe(3);
  });
  it('bleibt erhalten, wenn heute noch nicht geübt wurde', () => {
    expect(streakFromDays(days(1, 2), now)).toBe(2);
  });
  it('bricht bei einer Lücke ab', () => {
    expect(streakFromDays(days(0, 2, 3), now)).toBe(1);
    expect(streakFromDays(days(2, 3), now)).toBe(0);
  });
});

describe('Tagesziel-Serie', () => {
  const counts = (...pairs: [number, number][]) => new Map(pairs.map(([o, n]) => [dayKey(now - o * DAY), n]));
  it('zählt nur Tage mit erreichtem Ziel', () => {
    expect(goalStreak(counts([0, 25], [1, 20], [2, 30]), 20, now)).toBe(3);
    expect(goalStreak(counts([0, 25], [1, 19], [2, 30]), 20, now)).toBe(1);
  });
  it('heute noch nicht erreicht bricht die Serie nicht', () => {
    expect(goalStreak(counts([0, 5], [1, 20]), 20, now)).toBe(1);
  });
});
