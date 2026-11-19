namespace DancePlatform.API.Models;

/// <summary>
/// Something on the user's dance calendar that repeats (a weekly class, a fortnightly
/// practice group) or happens once (<see cref="RepeatEveryWeeks"/> = 0). Occurrences are
/// computed, not stored: an occurrence only becomes a row when the user writes a
/// <see cref="DiaryEntry"/> for it.
/// </summary>
public class DiaryEvent
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public string Title { get; set; } = string.Empty;
    public string? Location { get; set; }

    /// <summary>First occurrence; its weekday is the weekday of every repeat.</summary>
    public DateOnly StartDate { get; set; }

    /// <summary>Last day an occurrence may fall on; null means it keeps going.</summary>
    public DateOnly? EndDate { get; set; }

    /// <summary>Wall-clock start, display only. The diary is day-based.</summary>
    public TimeOnly? StartTime { get; set; }

    /// <summary>0 = one-off, 1 = weekly, 2 = every other week, and so on.</summary>
    public int RepeatEveryWeeks { get; set; }

    /// <summary>Days of the week it repeats on, as a bitmask: bit 0 = Monday ... bit 6 = Sunday.
    /// 0 means "the weekday of <see cref="StartDate"/>" (rows from before this column existed).</summary>
    public int Weekdays { get; set; }

    public DateTime DateAdded { get; set; } = DateTime.UtcNow;

    public ICollection<DiaryEntry> Entries { get; set; } = new List<DiaryEntry>();

    /// <summary>True if the schedule puts an occurrence on <paramref name="date"/>.
    /// Mirrors <c>occursOn</c> in the UI's diary.utils.ts.</summary>
    public bool OccursOn(DateOnly date)
    {
        if (date < StartDate) return false;
        if (EndDate is { } end && date > end) return false;
        if (RepeatEveryWeeks <= 0) return date == StartDate;

        var mask = Weekdays != 0 ? Weekdays : 1 << MondayIndex(StartDate);
        if ((mask & (1 << MondayIndex(date))) == 0) return false;

        // "Every N weeks" counts calendar weeks (Monday-based) from the start's week, so a
        // Mon+Thu class every 2 weeks keeps both days in the same on-week.
        var startMonday = StartDate.DayNumber - MondayIndex(StartDate);
        var dateMonday = date.DayNumber - MondayIndex(date);
        return (dateMonday - startMonday) / 7 % RepeatEveryWeeks == 0;
    }

    private static int MondayIndex(DateOnly d) => ((int)d.DayOfWeek + 6) % 7;
}
