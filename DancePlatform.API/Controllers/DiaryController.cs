using DancePlatform.API.DTOs.Diary;
using DancePlatform.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DancePlatform.API.Controllers;

/// <summary>The user's private dance diary: day entries and the recurring events
/// (classes, practice groups) they can be written against.</summary>
[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DiaryController : AppControllerBase
{
    private readonly IDiaryService _diary;

    public DiaryController(IDiaryService diary) => _diary = diary;

    [HttpGet("entries")]
    public async Task<IActionResult> GetEntries([FromQuery] DateOnly? from, [FromQuery] DateOnly? to, [FromQuery] int? eventId) =>
        Ok(await _diary.GetEntriesAsync(CurrentUserId!.Value, from, to, eventId));

    [HttpPost("entries")]
    public async Task<IActionResult> CreateEntry([FromBody] SaveDiaryEntryRequest request)
    {
        var entry = await _diary.CreateEntryAsync(CurrentUserId!.Value, request);
        return entry is null
            ? BadRequest(new { message = "Write something first. For a class, pick a day it falls on that has no entry yet." })
            : Ok(entry);
    }

    [HttpPut("entries/{id}")]
    public async Task<IActionResult> UpdateEntry(int id, [FromBody] SaveDiaryEntryRequest request)
    {
        var entry = await _diary.UpdateEntryAsync(CurrentUserId!.Value, id, request);
        return entry is null ? NotFound() : Ok(entry);
    }

    [HttpDelete("entries/{id}")]
    public async Task<IActionResult> DeleteEntry(int id) =>
        await _diary.DeleteEntryAsync(CurrentUserId!.Value, id) ? NoContent() : NotFound();

    [HttpGet("events")]
    public async Task<IActionResult> GetEvents() =>
        Ok(await _diary.GetEventsAsync(CurrentUserId!.Value));

    [HttpPost("events")]
    public async Task<IActionResult> CreateEvent([FromBody] SaveDiaryEventRequest request)
    {
        var ev = await _diary.CreateEventAsync(CurrentUserId!.Value, request);
        return ev is null ? BadRequest(new { message = "Give it a title, and an end date after the start." }) : Ok(ev);
    }

    [HttpPut("events/{id}")]
    public async Task<IActionResult> UpdateEvent(int id, [FromBody] SaveDiaryEventRequest request)
    {
        var ev = await _diary.UpdateEventAsync(CurrentUserId!.Value, id, request);
        return ev is null ? NotFound() : Ok(ev);
    }

    [HttpDelete("events/{id}")]
    public async Task<IActionResult> DeleteEvent(int id) =>
        await _diary.DeleteEventAsync(CurrentUserId!.Value, id) ? NoContent() : NotFound();
}
