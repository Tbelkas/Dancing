import { describe, it, expect } from 'vitest';
import {
  addDays, daysBetween, lastOccurrenceOnOrBefore, monthGrid, occurrencesBetween, occursOn,
  scheduleLabel, shiftMonth
} from './diary.utils';

describe('diary.utils', () => {
  const weekly = { startDate: '2026-11-03', endDate: null, repeatEveryWeeks: 1 }; // a Tuesday

  it('adds days across month and DST boundaries', () => {
    expect(addDays('2026-10-31', 1)).toBe('2026-11-01');
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30');
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2);
  });

  it('decides occurrences like the API does', () => {
    expect(occursOn(weekly, '2026-11-03')).toBe(true);
    expect(occursOn(weekly, '2026-11-10')).toBe(true);
    expect(occursOn(weekly, '2026-11-11')).toBe(false);
    expect(occursOn(weekly, '2026-10-27')).toBe(false);
    const fortnightly = { ...weekly, repeatEveryWeeks: 2 };
    expect(occursOn(fortnightly, '2026-11-10')).toBe(false);
    expect(occursOn(fortnightly, '2026-11-17')).toBe(true);
    const once = { ...weekly, repeatEveryWeeks: 0 };
    expect(occursOn(once, '2026-11-03')).toBe(true);
    expect(occursOn(once, '2026-11-10')).toBe(false);
    const ended = { ...weekly, endDate: '2026-11-12' };
    expect(occursOn(ended, '2026-11-10')).toBe(true);
    expect(occursOn(ended, '2026-11-17')).toBe(false);
  });

  it('lists occurrences inside a range, honouring the end date', () => {
    expect(occurrencesBetween(weekly, '2026-11-01', '2026-11-30'))
      .toEqual(['2026-11-03', '2026-11-10', '2026-11-17', '2026-11-24']);
    expect(occurrencesBetween({ ...weekly, endDate: '2026-11-15' }, '2026-11-01', '2026-11-30'))
      .toEqual(['2026-11-03', '2026-11-10']);
    expect(occurrencesBetween(weekly, '2026-12-28', '2027-01-10')).toEqual(['2026-12-29', '2027-01-05']);
    expect(occurrencesBetween(weekly, '2026-10-01', '2026-10-31')).toEqual([]);
  });

  it('finds the latest past occurrence', () => {
    expect(lastOccurrenceOnOrBefore(weekly, '2026-11-19')).toBe('2026-11-17');
    expect(lastOccurrenceOnOrBefore(weekly, '2026-11-17')).toBe('2026-11-17');
    expect(lastOccurrenceOnOrBefore(weekly, '2026-11-01')).toBeNull();
  });

  it('builds a Monday-first month grid', () => {
    const grid = monthGrid('2026-11'); // Nov 1 2026 is a Sunday
    expect(grid[0]).toBe('2026-10-26');
    expect(grid[6]).toBe('2026-11-01');
    expect(grid.length % 7).toBe(0);
    expect(grid[grid.length - 1] >= '2026-11-30').toBe(true);
    expect(shiftMonth('2026-12', 1)).toBe('2027-01');
    expect(shiftMonth('2026-01', -1)).toBe('2025-12');
  });

  it('describes the schedule', () => {
    expect(scheduleLabel(weekly)).toBe('Weekly on Tuesdays');
    expect(scheduleLabel({ ...weekly, repeatEveryWeeks: 2 })).toBe('Every 2 weeks on Tuesdays');
    expect(scheduleLabel({ ...weekly, repeatEveryWeeks: 0 })).toBe('Once');
  });
});
