import { DiaryEvent } from '../../models/diary.model';
import { toLocalDateString } from './video-url.utils';

/**
 * Day arithmetic for the diary. Everything works on YYYY-MM-DD strings parsed as LOCAL
 * midnight and moves through calendar fields, never +/- 86400000 ms, so DST can't shift a day.
 */

export function parseLocalDate(date: string): Date {
  return new Date(date + 'T00:00:00');
}

export function addDays(date: string, days: number): string {
  const d = parseLocalDate(date);
  d.setDate(d.getDate() + days);
  return toLocalDateString(d);
}

/** Whole days from a to b (b - a), immune to DST because it counts in UTC calendar days. */
export function daysBetween(a: string, b: string): number {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
}

/** Mirrors DiaryEvent.OccursOn on the API: same rule decides what the server accepts. */
export function occursOn(event: Pick<DiaryEvent, 'startDate' | 'endDate' | 'repeatEveryWeeks'>, date: string): boolean {
  if (date < event.startDate) return false;
  if (event.endDate && date > event.endDate) return false;
  const days = daysBetween(event.startDate, date);
  return event.repeatEveryWeeks <= 0 ? days === 0 : days % (7 * event.repeatEveryWeeks) === 0;
}

/** Every occurrence date of the event within [from, to], ascending. */
export function occurrencesBetween(
  event: Pick<DiaryEvent, 'startDate' | 'endDate' | 'repeatEveryWeeks'>,
  from: string,
  to: string
): string[] {
  const last = event.endDate && event.endDate < to ? event.endDate : to;
  if (event.repeatEveryWeeks <= 0) {
    return event.startDate >= from && event.startDate <= last ? [event.startDate] : [];
  }
  const step = 7 * event.repeatEveryWeeks;
  // Jump straight to the first occurrence on or after `from` instead of walking from the start.
  let offset = Math.max(0, daysBetween(event.startDate, from));
  offset = Math.ceil(offset / step) * step;
  const out: string[] = [];
  for (let d = addDays(event.startDate, offset); d <= last; d = addDays(d, step)) out.push(d);
  return out;
}

/** The most recent occurrence on or before `today`, or null if the event hasn't started. */
export function lastOccurrenceOnOrBefore(
  event: Pick<DiaryEvent, 'startDate' | 'endDate' | 'repeatEveryWeeks'>,
  today: string
): string | null {
  const cap = event.endDate && event.endDate < today ? event.endDate : today;
  if (cap < event.startDate) return null;
  if (event.repeatEveryWeeks <= 0) return event.startDate;
  const step = 7 * event.repeatEveryWeeks;
  const n = Math.floor(daysBetween(event.startDate, cap) / step);
  return addDays(event.startDate, n * step);
}

/** The 6x7 (or 5x7) Monday-first grid of days that shows `month` (YYYY-MM). */
export function monthGrid(month: string): string[] {
  const first = month + '-01';
  const weekday = (parseLocalDate(first).getDay() + 6) % 7; // Monday = 0
  const start = addDays(first, -weekday);
  const [y, m] = month.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const cells = Math.ceil((weekday + daysInMonth) / 7) * 7;
  return Array.from({ length: cells }, (_, i) => addDays(start, i));
}

export function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

const WEEKDAYS = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];

/** "Weekly on Tuesdays", "Every 2 weeks on Fridays", "Once". */
export function scheduleLabel(event: Pick<DiaryEvent, 'startDate' | 'repeatEveryWeeks'>): string {
  if (event.repeatEveryWeeks <= 0) return 'Once';
  const day = WEEKDAYS[parseLocalDate(event.startDate).getDay()];
  return event.repeatEveryWeeks === 1 ? `Weekly on ${day}` : `Every ${event.repeatEveryWeeks} weeks on ${day}`;
}

/** "19:30:00" -> "19:30"; null stays null. */
export function shortTime(time: string | null): string | null {
  return time ? time.slice(0, 5) : null;
}
