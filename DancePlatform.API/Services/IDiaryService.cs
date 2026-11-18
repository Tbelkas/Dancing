using DancePlatform.API.DTOs.Diary;

namespace DancePlatform.API.Services;

public interface IDiaryService
{
    /// <summary>The user's entries, newest first, optionally limited to a date range
    /// (inclusive) and/or one event.</summary>
    Task<List<DiaryEntryDto>> GetEntriesAsync(int userId, DateOnly? from, DateOnly? to, int? eventId);

    /// <summary>Null when the input is invalid: empty entry, an event the user doesn't own,
    /// a date the event doesn't fall on, or an occurrence that already has an entry.</summary>
    Task<DiaryEntryDto?> CreateEntryAsync(int userId, SaveDiaryEntryRequest request);

    /// <summary>Rewrites title/body (and date, for free entries) of an own entry.
    /// Null if not found or empty.</summary>
    Task<DiaryEntryDto?> UpdateEntryAsync(int userId, int id, SaveDiaryEntryRequest request);

    Task<bool> DeleteEntryAsync(int userId, int id);

    Task<List<DiaryEventDto>> GetEventsAsync(int userId);

    /// <summary>Null when the schedule is invalid (end before start, empty title).</summary>
    Task<DiaryEventDto?> CreateEventAsync(int userId, SaveDiaryEventRequest request);

    Task<DiaryEventDto?> UpdateEventAsync(int userId, int id, SaveDiaryEventRequest request);

    /// <summary>Deletes the event; its entries survive as free entries carrying its title.</summary>
    Task<bool> DeleteEventAsync(int userId, int id);
}
