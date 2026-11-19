using DancePlatform.API.Data;
using DancePlatform.API.DTOs.Diary;
using DancePlatform.API.Models;
using Microsoft.EntityFrameworkCore;

namespace DancePlatform.API.Services;

public class DiaryService : IDiaryService
{
    private readonly AppDbContext _db;

    public DiaryService(AppDbContext db) => _db = db;

    public Task<List<DiaryEntryDto>> GetEntriesAsync(int userId, DateOnly? from, DateOnly? to, int? eventId)
    {
        var q = _db.DiaryEntries.Where(e => e.UserId == userId);
        if (from is { } f) q = q.Where(e => e.Date >= f);
        if (to is { } t) q = q.Where(e => e.Date <= t);
        if (eventId is { } ev) q = q.Where(e => e.DiaryEventId == ev);
        return Project(q.OrderByDescending(e => e.Date).ThenByDescending(e => e.Id)).ToListAsync();
    }

    public async Task<DiaryEntryDto?> CreateEntryAsync(int userId, SaveDiaryEntryRequest request)
    {
        var title = Clean(request.Title);
        var body = (request.Body ?? string.Empty).Trim();
        if (title is null && body.Length == 0) return null;

        if (request.EventId is { } eventId)
        {
            var ev = await _db.DiaryEvents.FirstOrDefaultAsync(e => e.Id == eventId && e.UserId == userId);
            if (ev is null || !ev.OccursOn(request.Date)) return null;
            if (await _db.DiaryEntries.AnyAsync(e => e.DiaryEventId == eventId && e.Date == request.Date)) return null;
        }

        var entry = new DiaryEntry
        {
            UserId = userId,
            Date = request.Date,
            DiaryEventId = request.EventId,
            Title = title,
            Body = body
        };
        _db.DiaryEntries.Add(entry);
        await _db.SaveChangesAsync();
        return await GetEntryAsync(entry.Id);
    }

    public async Task<DiaryEntryDto?> UpdateEntryAsync(int userId, int id, SaveDiaryEntryRequest request)
    {
        var entry = await _db.DiaryEntries.FirstOrDefaultAsync(e => e.Id == id && e.UserId == userId);
        if (entry is null) return null;

        var title = Clean(request.Title);
        var body = (request.Body ?? string.Empty).Trim();
        if (title is null && body.Length == 0) return null;

        // An event entry is pinned to its occurrence; only free entries can move days.
        if (entry.DiaryEventId is null) entry.Date = request.Date;
        entry.Title = title;
        entry.Body = body;
        entry.DateUpdated = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return await GetEntryAsync(entry.Id);
    }

    public async Task<bool> DeleteEntryAsync(int userId, int id)
    {
        var entry = await _db.DiaryEntries.FirstOrDefaultAsync(e => e.Id == id && e.UserId == userId);
        if (entry is null) return false;
        _db.DiaryEntries.Remove(entry);
        await _db.SaveChangesAsync();
        return true;
    }

    public Task<List<DiaryEventDto>> GetEventsAsync(int userId) =>
        ProjectEvents(_db.DiaryEvents.Where(e => e.UserId == userId)
                .OrderBy(e => e.StartDate).ThenBy(e => e.Id))
            .ToListAsync();

    public async Task<DiaryEventDto?> CreateEventAsync(int userId, SaveDiaryEventRequest request)
    {
        if (!Valid(request)) return null;
        var ev = new DiaryEvent { UserId = userId };
        Apply(ev, request);
        _db.DiaryEvents.Add(ev);
        await _db.SaveChangesAsync();
        return await GetEventAsync(ev.Id);
    }

    public async Task<DiaryEventDto?> UpdateEventAsync(int userId, int id, SaveDiaryEventRequest request)
    {
        if (!Valid(request)) return null;
        var ev = await _db.DiaryEvents.FirstOrDefaultAsync(e => e.Id == id && e.UserId == userId);
        if (ev is null) return null;
        // Entries already written stay linked even if the new schedule no longer lands on
        // their day: the write-up of a class that happened is still that class's history.
        Apply(ev, request);
        await _db.SaveChangesAsync();
        return await GetEventAsync(ev.Id);
    }

    public async Task<bool> DeleteEventAsync(int userId, int id)
    {
        var ev = await _db.DiaryEvents.Include(e => e.Entries)
            .FirstOrDefaultAsync(e => e.Id == id && e.UserId == userId);
        if (ev is null) return false;

        // Keep the write-ups: they're the user's memories, not the schedule's.
        foreach (var entry in ev.Entries)
        {
            entry.Title ??= ev.Title;
            entry.DiaryEventId = null;
        }
        _db.DiaryEvents.Remove(ev);
        await _db.SaveChangesAsync();
        return true;
    }

    private static bool Valid(SaveDiaryEventRequest r) =>
        !string.IsNullOrWhiteSpace(r.Title)
        && r.RepeatEveryWeeks is >= 0 and <= 52
        && r.Weekdays is >= 0 and <= 127
        && (r.EndDate is null || r.EndDate >= r.StartDate);

    private static void Apply(DiaryEvent ev, SaveDiaryEventRequest r)
    {
        ev.Title = r.Title.Trim();
        ev.Location = Clean(r.Location);
        ev.StartDate = r.StartDate;
        ev.RepeatEveryWeeks = r.RepeatEveryWeeks;
        ev.EndDate = r.RepeatEveryWeeks == 0 ? null : r.EndDate;
        ev.Weekdays = r.RepeatEveryWeeks == 0 ? 0 : r.Weekdays;
        ev.StartTime = r.StartTime;
    }

    private static string? Clean(string? s) => string.IsNullOrWhiteSpace(s) ? null : s.Trim();

    private Task<DiaryEntryDto?> GetEntryAsync(int id) =>
        Project(_db.DiaryEntries.Where(e => e.Id == id)).FirstOrDefaultAsync();

    private Task<DiaryEventDto?> GetEventAsync(int id) =>
        ProjectEvents(_db.DiaryEvents.Where(e => e.Id == id)).FirstOrDefaultAsync();

    private static IQueryable<DiaryEntryDto> Project(IQueryable<DiaryEntry> q) =>
        q.Select(e => new DiaryEntryDto
        {
            Id = e.Id,
            Date = e.Date,
            EventId = e.DiaryEventId,
            EventTitle = e.DiaryEvent != null ? e.DiaryEvent.Title : null,
            Title = e.Title,
            Body = e.Body,
            DateAdded = e.DateAdded,
            DateUpdated = e.DateUpdated
        });

    private static IQueryable<DiaryEventDto> ProjectEvents(IQueryable<DiaryEvent> q) =>
        q.Select(e => new DiaryEventDto
        {
            Id = e.Id,
            Title = e.Title,
            Location = e.Location,
            StartDate = e.StartDate,
            EndDate = e.EndDate,
            StartTime = e.StartTime,
            RepeatEveryWeeks = e.RepeatEveryWeeks,
            Weekdays = e.Weekdays,
            EntryCount = e.Entries.Count
        });
}
