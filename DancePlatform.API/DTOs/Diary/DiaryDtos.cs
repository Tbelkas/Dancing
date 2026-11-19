using System.ComponentModel.DataAnnotations;

namespace DancePlatform.API.DTOs.Diary;

public class DiaryEntryDto
{
    public int Id { get; set; }
    public DateOnly Date { get; set; }
    public int? EventId { get; set; }
    /// <summary>Current title of the linked event, for display; null for free entries.</summary>
    public string? EventTitle { get; set; }
    public string? Title { get; set; }
    public string Body { get; set; } = string.Empty;
    public DateTime DateAdded { get; set; }
    public DateTime DateUpdated { get; set; }
}

public class SaveDiaryEntryRequest
{
    [Required] public DateOnly Date { get; set; }
    public int? EventId { get; set; }
    [MaxLength(200)] public string? Title { get; set; }
    [MaxLength(20000)] public string? Body { get; set; }
}

public class DiaryEventDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Location { get; set; }
    public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }
    public TimeOnly? StartTime { get; set; }
    public int RepeatEveryWeeks { get; set; }
    /// <summary>Bitmask, bit 0 = Monday ... bit 6 = Sunday; 0 = the start date's weekday.</summary>
    public int Weekdays { get; set; }
    /// <summary>How many occurrences have a write-up.</summary>
    public int EntryCount { get; set; }
}

public class SaveDiaryEventRequest
{
    [Required, MaxLength(200)] public string Title { get; set; } = string.Empty;
    [MaxLength(200)] public string? Location { get; set; }
    [Required] public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }
    public TimeOnly? StartTime { get; set; }
    [Range(0, 52)] public int RepeatEveryWeeks { get; set; }
    /// <summary>Bitmask, bit 0 = Monday ... bit 6 = Sunday; 0 = the start date's weekday.</summary>
    [Range(0, 127)] public int Weekdays { get; set; }
}
