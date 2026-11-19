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

type Schedule = Pick<DiaryEvent, 'startDate' | 'endDate' | 'repeatEveryWeeks' | 'weekdays'>;

/** Monday = 0 ... Sunday = 6. Matches the bit order of `DiaryEvent.weekdays`. */
export function mondayIndex(date: string): number {
  return (parseLocalDate(date).getDay() + 6) % 7;
}

/** The weekdays bitmask in effect: 0 on the event means "just the start date's weekday". */
export function effectiveWeekdays(event: Pick<DiaryEvent, 'startDate' | 'weekdays'>): number {
  return event.weekdays || 1 << mondayIndex(event.startDate);
}

/** Mirrors DiaryEvent.OccursOn on the API: same rule decides what the server accepts. */
export function occursOn(event: Schedule, date: string): boolean {
  if (date < event.startDate) return false;
  if (event.endDate && date > event.endDate) return false;
  if (event.repeatEveryWeeks <= 0) return date === event.startDate;
  if ((effectiveWeekdays(event) & (1 << mondayIndex(date))) === 0) return false;
  // Every N weeks counts calendar (Monday-based) weeks from the start's week, so all the
  // chosen days of one on-week stay together.
  const startMonday = addDays(event.startDate, -mondayIndex(event.startDate));
  const dateMonday = addDays(date, -mondayIndex(date));
  return (daysBetween(startMonday, dateMonday) / 7) % event.repeatEveryWeeks === 0;
}

/** Every occurrence date of the event within [from, to], ascending. Callers pass short
 *  ranges (a calendar page, a fortnight), so walking day by day is fine. */
export function occurrencesBetween(event: Schedule, from: string, to: string): string[] {
  const first = from > event.startDate ? from : event.startDate;
  const last = event.endDate && event.endDate < to ? event.endDate : to;
  const out: string[] = [];
  for (let d = first; d <= last; d = addDays(d, 1)) if (occursOn(event, d)) out.push(d);
  return out;
}

/** The most recent occurrence on or before `today`, or null if the event hasn't started. */
export function lastOccurrenceOnOrBefore(event: Schedule, today: string): string | null {
  const cap = event.endDate && event.endDate < today ? event.endDate : today;
  if (cap < event.startDate) return null;
  if (event.repeatEveryWeeks <= 0) return event.startDate;
  // An occurrence is at most one full cycle back.
  const floor = addDays(cap, -7 * event.repeatEveryWeeks - 7);
  for (let d = cap; d >= event.startDate && d >= floor; d = addDays(d, -1)) if (occursOn(event, d)) return d;
  return null;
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

/** Monday-first, same order as the bitmask. */
export const WEEKDAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEKDAY_PLURAL = ['Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays', 'Sundays'];

/** "Weekly on Tuesdays", "Weekly on Mon, Wed, Fri", "Every 2 weeks on Fridays", "Once". */
export function scheduleLabel(event: Pick<DiaryEvent, 'startDate' | 'repeatEveryWeeks' | 'weekdays'>): string {
  if (event.repeatEveryWeeks <= 0) return 'Once';
  const mask = effectiveWeekdays(event);
  const days = [0, 1, 2, 3, 4, 5, 6].filter(i => mask & (1 << i));
  const dayText = days.length === 7 ? 'every day'
    : days.length === 1 ? `on ${WEEKDAY_PLURAL[days[0]]}`
    : `on ${days.map(i => WEEKDAY_SHORT[i]).join(', ')}`;
  if (days.length === 7) return event.repeatEveryWeeks === 1 ? 'Every day' : `Every day, every ${event.repeatEveryWeeks} weeks`;
  return event.repeatEveryWeeks === 1 ? `Weekly ${dayText}` : `Every ${event.repeatEveryWeeks} weeks ${dayText}`;
}

/** "19:30:00" -> "19:30"; null stays null. */
export function shortTime(time: string | null): string | null {
  return time ? time.slice(0, 5) : null;
}
