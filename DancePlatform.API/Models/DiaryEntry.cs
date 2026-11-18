namespace DancePlatform.API.Models;

/// <summary>
/// One page of the user's dance diary: what happened on a calendar day. Either free-standing
/// or the write-up of one occurrence of a <see cref="DiaryEvent"/> (at most one per occurrence).
/// Private to the owner.
/// </summary>
public class DiaryEntry
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    /// <summary>Local calendar day the entry belongs to.</summary>
    public DateOnly Date { get; set; }

    public int? DiaryEventId { get; set; }
    public DiaryEvent? DiaryEvent { get; set; }

    /// <summary>Optional heading. Event entries fall back to the event's title.</summary>
    public string? Title { get; set; }
    public string Body { get; set; } = string.Empty;

    public DateTime DateAdded { get; set; } = DateTime.UtcNow;
    public DateTime DateUpdated { get; set; } = DateTime.UtcNow;
}
