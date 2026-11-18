import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DiaryEntry, DiaryEvent, SaveDiaryEntryPayload, SaveDiaryEventPayload } from '../../models/diary.model';

@Injectable({ providedIn: 'root' })
export class DiaryService {
  private readonly base = `${environment.apiUrl}/diary`;

  constructor(private http: HttpClient) {}

  /** Newest first. Range is inclusive; omit everything for the whole diary. */
  getEntries(opts: { from?: string; to?: string; eventId?: number } = {}): Observable<DiaryEntry[]> {
    let params = new HttpParams();
    if (opts.from) params = params.set('from', opts.from);
    if (opts.to) params = params.set('to', opts.to);
    if (opts.eventId != null) params = params.set('eventId', opts.eventId);
    return this.http.get<DiaryEntry[]>(`${this.base}/entries`, { params });
  }

  createEntry(payload: SaveDiaryEntryPayload): Observable<DiaryEntry> {
    return this.http.post<DiaryEntry>(`${this.base}/entries`, payload);
  }

  updateEntry(id: number, payload: SaveDiaryEntryPayload): Observable<DiaryEntry> {
    return this.http.put<DiaryEntry>(`${this.base}/entries/${id}`, payload);
  }

  deleteEntry(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/entries/${id}`);
  }

  getEvents(): Observable<DiaryEvent[]> {
    return this.http.get<DiaryEvent[]>(`${this.base}/events`);
  }

  createEvent(payload: SaveDiaryEventPayload): Observable<DiaryEvent> {
    return this.http.post<DiaryEvent>(`${this.base}/events`, payload);
  }

  updateEvent(id: number, payload: SaveDiaryEventPayload): Observable<DiaryEvent> {
    return this.http.put<DiaryEvent>(`${this.base}/events/${id}`, payload);
  }

  deleteEvent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/events/${id}`);
  }
}
