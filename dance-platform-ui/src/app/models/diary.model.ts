export interface DiaryEntry {
  id: number;
  /** Local calendar day, YYYY-MM-DD. */
  date: string;
  eventId: number | null;
  /** Current title of the linked event; null for free entries. */
  eventTitle: string | null;
  title: string | null;
  body: string;
  dateAdded: string;
  dateUpdated: string;
}

export interface DiaryEvent {
  id: number;
  title: string;
  location: string | null;
  /** First occurrence, YYYY-MM-DD. Its weekday is the weekday of every repeat. */
  startDate: string;
  endDate: string | null;
  /** "HH:mm:ss", display only. */
  startTime: string | null;
  /** 0 = one-off, 1 = weekly, 2 = every other week, ... */
  repeatEveryWeeks: number;
  /** Bitmask, bit 0 = Monday ... bit 6 = Sunday; 0 = the start date's weekday. */
  weekdays: number;
  entryCount: number;
}

export interface SaveDiaryEntryPayload {
  date: string;
  eventId?: number | null;
  title?: string | null;
  body: string;
}

export interface SaveDiaryEventPayload {
  title: string;
  location?: string | null;
  startDate: string;
  endDate?: string | null;
  startTime?: string | null;
  repeatEveryWeeks: number;
  weekdays: number;
}
