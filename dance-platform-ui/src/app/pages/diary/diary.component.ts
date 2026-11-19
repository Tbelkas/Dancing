import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { DiaryService } from '../../core/services/diary.service';
import { PracticeService } from '../../core/services/practice.service';
import { ToastService } from '../../core/services/toast.service';
import { ConfirmService } from '../../core/services/confirm.service';
import { DiaryEntry, DiaryEvent, SaveDiaryEventPayload } from '../../models/diary.model';
import { PracticeSession } from '../../models/practice-session.model';
import { toPracticeDateString } from '../../core/utils/video-url.utils';
import { meaningfulSessions } from '../../core/utils/practice.utils';
import {
  addDays, effectiveWeekdays, lastOccurrenceOnOrBefore, monthGrid, mondayIndex, occurrencesBetween,
  occursOn, parseLocalDate, scheduleLabel, shiftMonth, shortTime, WEEKDAY_SHORT
} from '../../core/utils/diary.utils';
import { delayedLoading } from '../../core/utils/delayed-loading';

interface CalendarCell {
  date: string;
  day: number;
  inMonth: boolean;
  isToday: boolean;
  isFuture: boolean;
  events: { id: number; title: string; written: boolean }[];
  /** Free entries plus event write-ups. */
  entryCount: number;
  practiced: boolean;
}

interface Occurrence {
  event: DiaryEvent;
  entry: DiaryEntry | null;
}

/** The one editor on the page. `key` names the slot it's open in. */
interface Draft {
  key: string;
  entryId: number | null;
  eventId: number | null;
  date: string;
  title: string;
  body: string;
}

interface EventForm {
  id: number | null;
  title: string;
  location: string;
  startDate: string;
  startTime: string;
  repeatEveryWeeks: number;
  /** Bitmask, bit 0 = Monday. */
  weekdays: number;
  endDate: string;
}

/** How far back the "not written up yet" reminder looks. */
const UNWRITTEN_LOOKBACK_DAYS = 14;

@Component({
  selector: 'app-diary',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './diary.component.html',
  styleUrls: ['./diary.component.css']
})
export class DiaryComponent implements OnInit {
  readonly weekdays = WEEKDAY_SHORT;
  readonly repeatOptions = [
    { value: 1, label: 'Every week' },
    { value: 2, label: 'Every 2 weeks' },
    { value: 3, label: 'Every 3 weeks' },
    { value: 4, label: 'Every 4 weeks' },
    { value: 0, label: 'Just once' }
  ];

  readonly today = toPracticeDateString(new Date());

  loading = signal(true);
  showSkeleton = delayedLoading(this.loading);
  saving = signal(false);

  events = signal<DiaryEvent[]>([]);
  /** The whole diary. A personal diary stays small enough to hold in memory, and having it all
   *  lets the calendar, the reminders and each class's history read one source. */
  entries = signal<DiaryEntry[]>([]);
  practiceMinutesByDay = signal<Map<string, number>>(new Map());

  month = signal(this.today.slice(0, 7));
  selected = signal(this.today);
  draft = signal<Draft | null>(null);
  eventForm = signal<EventForm | null>(null);
  historyEventId = signal<number | null>(null);

  monthLabel = computed(() =>
    parseLocalDate(this.month() + '-01').toLocaleDateString(undefined, { month: 'long', year: 'numeric' }));

  selectedLabel = computed(() =>
    parseLocalDate(this.selected()).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));

  private entriesByDay = computed(() => {
    const map = new Map<string, DiaryEntry[]>();
    for (const e of this.entries()) {
      const list = map.get(e.date);
      if (list) list.push(e); else map.set(e.date, [e]);
    }
    return map;
  });

  cells = computed<CalendarCell[]>(() => {
    const grid = monthGrid(this.month());
    const from = grid[0];
    const to = grid[grid.length - 1];
    const byDay = this.entriesByDay();
    const occ = new Map<string, { id: number; title: string; written: boolean }[]>();
    for (const ev of this.events()) {
      for (const d of occurrencesBetween(ev, from, to)) {
        const written = (byDay.get(d) ?? []).some(e => e.eventId === ev.id);
        const list = occ.get(d);
        const item = { id: ev.id, title: ev.title, written };
        if (list) list.push(item); else occ.set(d, [item]);
      }
    }
    const practice = this.practiceMinutesByDay();
    const month = this.month();
    return grid.map(date => ({
      date,
      day: Number(date.slice(8)),
      inMonth: date.startsWith(month),
      isToday: date === this.today,
      isFuture: date > this.today,
      events: occ.get(date) ?? [],
      entryCount: (byDay.get(date) ?? []).length,
      practiced: (practice.get(date) ?? 0) > 0
    }));
  });

  occurrences = computed<Occurrence[]>(() => {
    const date = this.selected();
    const dayEntries = this.entriesByDay().get(date) ?? [];
    return this.events()
      .filter(ev => occursOn(ev, date))
      .sort((a, b) => (a.startTime ?? '99').localeCompare(b.startTime ?? '99'))
      .map(event => ({ event, entry: dayEntries.find(e => e.eventId === event.id) ?? null }));
  });

  /** Everything on the day that isn't the write-up of a scheduled occurrence — including
   *  write-ups whose class has since been rescheduled off this day. */
  freeEntries = computed(() => {
    const used = new Set(this.occurrences().map(o => o.entry?.id).filter(id => id != null));
    return (this.entriesByDay().get(this.selected()) ?? [])
      .filter(e => !used.has(e.id))
      .sort((a, b) => a.id - b.id);
  });

  selectedPracticeMinutes = computed(() => this.practiceMinutesByDay().get(this.selected()) ?? 0);

  /** Classes that happened recently and have nothing written about them yet. */
  unwritten = computed(() => {
    const since = addDays(this.today, -UNWRITTEN_LOOKBACK_DAYS);
    const byDay = this.entriesByDay();
    const out: { event: DiaryEvent; date: string }[] = [];
    for (const ev of this.events()) {
      for (const d of occurrencesBetween(ev, since, this.today)) {
        if (!(byDay.get(d) ?? []).some(e => e.eventId === ev.id)) out.push({ event: ev, date: d });
      }
    }
    return out.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  });

  history = computed(() => {
    const id = this.historyEventId();
    return id == null ? [] : this.entries().filter(e => e.eventId === id);
  });

  constructor(
    private diary: DiaryService,
    private practice: PracticeService,
    private toast: ToastService,
    private confirm: ConfirmService
  ) {}

  ngOnInit(): void {
    forkJoin({
      events: this.diary.getEvents(),
      entries: this.diary.getEntries(),
      // The diary works without it; practice dots are a bonus.
      sessions: this.practice.getAll().pipe(catchError(() => of([] as PracticeSession[])))
    }).subscribe({
      next: ({ events, entries, sessions }) => {
        this.events.set(events);
        this.entries.set(entries);
        const minutes = new Map<string, number>();
        for (const s of meaningfulSessions(sessions)) {
          minutes.set(s.date, (minutes.get(s.date) ?? 0) + Math.round(s.totalSeconds / 60));
        }
        this.practiceMinutesByDay.set(minutes);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error("Couldn't load your diary.");
      }
    });
  }

  // ---------- Calendar ----------

  prevMonth(): void { this.month.update(m => shiftMonth(m, -1)); }
  nextMonth(): void { this.month.update(m => shiftMonth(m, 1)); }

  goToday(): void { this.selectDay(this.today); }

  selectDay(date: string): void {
    if (date !== this.selected() && this.draft()) this.draft.set(null);
    this.selected.set(date);
    this.month.set(date.slice(0, 7));
  }

  cellLabel(cell: CalendarCell): string {
    const parts = [parseLocalDate(cell.date).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })];
    for (const e of cell.events) parts.push(`${e.title}${e.written ? ' (written up)' : ''}`);
    if (cell.entryCount) parts.push(`${cell.entryCount} ${cell.entryCount === 1 ? 'entry' : 'entries'}`);
    if (cell.practiced) parts.push('practiced');
    return parts.join(', ');
  }

  // ---------- Entries ----------

  writeOccurrence(o: Occurrence): void {
    if (o.entry) { this.editEntry(o.entry); return; }
    this.draft.set({ key: `occ:${o.event.id}`, entryId: null, eventId: o.event.id, date: this.selected(), title: '', body: '' });
  }

  writeUnwritten(item: { event: DiaryEvent; date: string }): void {
    this.selectDay(item.date);
    this.draft.set({ key: `occ:${item.event.id}`, entryId: null, eventId: item.event.id, date: item.date, title: '', body: '' });
  }

  newEntry(): void {
    this.draft.set({ key: 'new', entryId: null, eventId: null, date: this.selected(), title: '', body: '' });
  }

  editEntry(e: DiaryEntry): void {
    this.draft.set({
      key: e.eventId != null ? `occ:${e.eventId}` : `entry:${e.id}`,
      entryId: e.id, eventId: e.eventId, date: e.date, title: e.title ?? '', body: e.body
    });
  }

  /** Editing a write-up whose class was rescheduled off its day opens it in the free list. */
  isEditing(key: string, entry?: DiaryEntry | null): boolean {
    const d = this.draft();
    if (!d) return false;
    if (entry) return d.entryId === entry.id;
    return d.key === key && d.entryId == null;
  }

  cancelDraft(): void { this.draft.set(null); }

  updateDraft(patch: Partial<Draft>): void {
    this.draft.update(d => d ? { ...d, ...patch } : d);
  }

  saveDraft(): void {
    const d = this.draft();
    if (!d || this.saving()) return;
    if (!d.body.trim() && !d.title.trim()) {
      this.toast.error('Write something first.');
      return;
    }
    const payload = { date: d.date, eventId: d.eventId, title: d.title.trim() || null, body: d.body };
    const req = d.entryId != null ? this.diary.updateEntry(d.entryId, payload) : this.diary.createEntry(payload);
    this.saving.set(true);
    req.subscribe({
      next: saved => {
        this.entries.update(list => [saved, ...list.filter(e => e.id !== saved.id)]
          .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id));
        if (d.entryId == null && saved.eventId != null) this.bumpEntryCount(saved.eventId, 1);
        this.draft.set(null);
        this.saving.set(false);
        this.selectDay(saved.date);
      },
      error: err => {
        this.saving.set(false);
        this.toast.error(err?.error?.message ?? "That entry didn't save.");
      }
    });
  }

  async deleteEntry(e: DiaryEntry): Promise<void> {
    const ok = await this.confirm.ask('This removes the entry for good.', { title: 'Delete this entry?' });
    if (!ok) return;
    this.diary.deleteEntry(e.id).subscribe({
      next: () => {
        this.entries.update(list => list.filter(x => x.id !== e.id));
        if (e.eventId != null) this.bumpEntryCount(e.eventId, -1);
        if (this.draft()?.entryId === e.id) this.draft.set(null);
      },
      error: () => this.toast.error("Couldn't delete that entry.")
    });
  }

  entryHeading(e: DiaryEntry): string | null {
    return e.title ?? e.eventTitle;
  }

  // ---------- Events ----------

  openNewEvent(): void {
    this.eventForm.set({
      id: null, title: '', location: '', startDate: this.selected(), startTime: '',
      repeatEveryWeeks: 1, weekdays: 1 << mondayIndex(this.selected()), endDate: ''
    });
  }

  editEvent(ev: DiaryEvent): void {
    this.eventForm.set({
      id: ev.id, title: ev.title, location: ev.location ?? '', startDate: ev.startDate,
      startTime: shortTime(ev.startTime) ?? '', repeatEveryWeeks: ev.repeatEveryWeeks,
      weekdays: effectiveWeekdays(ev), endDate: ev.endDate ?? ''
    });
  }

  updateEventForm(patch: Partial<EventForm>): void {
    this.eventForm.update(f => {
      if (!f) return f;
      const next = { ...f, ...patch };
      // Moving the first date while only its own weekday is picked moves the day with it;
      // a hand-picked set of days is left alone.
      if (patch.startDate && f.startDate && f.weekdays === 1 << mondayIndex(f.startDate)) {
        next.weekdays = 1 << mondayIndex(patch.startDate);
      }
      return next;
    });
  }

  hasWeekday(f: EventForm, i: number): boolean {
    return (f.weekdays & (1 << i)) !== 0;
  }

  toggleWeekday(i: number): void {
    this.eventForm.update(f => f ? { ...f, weekdays: f.weekdays ^ (1 << i) } : f);
  }

  closeEventForm(): void { this.eventForm.set(null); }

  saveEvent(): void {
    const f = this.eventForm();
    if (!f || this.saving()) return;
    if (!f.title.trim()) { this.toast.error('Give the class a name.'); return; }
    if (!f.startDate) { this.toast.error('Pick the first date.'); return; }
    if (f.endDate && f.endDate < f.startDate) { this.toast.error('The last date has to come after the first.'); return; }
    if (f.repeatEveryWeeks > 0 && !f.weekdays) { this.toast.error('Pick at least one day of the week.'); return; }

    const payload: SaveDiaryEventPayload = {
      title: f.title.trim(),
      location: f.location.trim() || null,
      startDate: f.startDate,
      startTime: f.startTime ? `${f.startTime}:00` : null,
      repeatEveryWeeks: f.repeatEveryWeeks,
      weekdays: f.repeatEveryWeeks > 0 ? f.weekdays : 0,
      endDate: f.repeatEveryWeeks > 0 && f.endDate ? f.endDate : null
    };
    const req = f.id != null ? this.diary.updateEvent(f.id, payload) : this.diary.createEvent(payload);
    this.saving.set(true);
    req.subscribe({
      next: saved => {
        this.events.update(list => [...list.filter(e => e.id !== saved.id), saved]
          .sort((a, b) => a.startDate.localeCompare(b.startDate) || a.id - b.id));
        this.eventForm.set(null);
        this.saving.set(false);
        if (f.id == null) this.toast.success(`${saved.title} is on your calendar.`);
      },
      error: err => {
        this.saving.set(false);
        this.toast.error(err?.error?.message ?? "That class didn't save.");
      }
    });
  }

  /** Stops a recurring class from today on, keeping everything before it. */
  async endEvent(ev: DiaryEvent): Promise<void> {
    const last = lastOccurrenceOnOrBefore(ev, this.today) ?? ev.startDate;
    const ok = await this.confirm.ask(
      `It stays on the calendar up to ${this.formatDate(last)}, with everything you wrote. Nothing after that.`,
      { title: `Stop ${ev.title}?`, confirmLabel: 'Stop it', danger: false });
    if (!ok) return;
    this.diary.updateEvent(ev.id, {
      title: ev.title, location: ev.location, startDate: ev.startDate, startTime: ev.startTime,
      repeatEveryWeeks: ev.repeatEveryWeeks, weekdays: ev.weekdays, endDate: last
    }).subscribe({
      next: saved => this.events.update(list => list.map(e => e.id === saved.id ? saved : e)),
      error: () => this.toast.error("Couldn't update that class.")
    });
  }

  async deleteEvent(ev: DiaryEvent): Promise<void> {
    const ok = await this.confirm.ask(
      ev.entryCount > 0
        ? `It disappears from the calendar. Your ${ev.entryCount} ${ev.entryCount === 1 ? 'entry stays' : 'entries stay'} in the diary.`
        : 'It disappears from the calendar.',
      { title: `Delete ${ev.title}?` });
    if (!ok) return;
    this.diary.deleteEvent(ev.id).subscribe({
      next: () => {
        this.events.update(list => list.filter(e => e.id !== ev.id));
        // Mirror what the server did: the entries become free entries carrying the title.
        this.entries.update(list => list.map(e => e.eventId === ev.id
          ? { ...e, eventId: null, eventTitle: null, title: e.title ?? ev.title } : e));
        if (this.historyEventId() === ev.id) this.historyEventId.set(null);
      },
      error: () => this.toast.error("Couldn't delete that class.")
    });
  }

  toggleHistory(ev: DiaryEvent): void {
    this.historyEventId.update(id => id === ev.id ? null : ev.id);
  }

  isEnded(ev: DiaryEvent): boolean {
    return !!ev.endDate && ev.endDate < this.today;
  }

  // ---------- Formatting ----------

  schedule(ev: DiaryEvent): string {
    const parts = [scheduleLabel(ev)];
    if (ev.repeatEveryWeeks <= 0) parts[0] = this.formatDate(ev.startDate);
    const time = shortTime(ev.startTime);
    if (time) parts.push(time);
    if (ev.location) parts.push(ev.location);
    return parts.join(' · ');
  }

  time(ev: DiaryEvent): string | null { return shortTime(ev.startTime); }

  formatDate(date: string): string {
    return parseLocalDate(date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  }

  formatLongDate(date: string): string {
    return parseLocalDate(date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  private bumpEntryCount(eventId: number, delta: number): void {
    this.events.update(list => list.map(e => e.id === eventId ? { ...e, entryCount: e.entryCount + delta } : e));
  }
}
