# Module: Dance Diary

> Load alongside core-context.md for anything touching `/diary`.

A private calendar diary. Pick a day, write what happened. Recurring **classes** (weekly
lessons, a fortnightly practice group) show on every date they fall on, and each occurrence
can carry one write-up, so a class's history reads back as a timeline.

## Backend
- Controller `Controllers/DiaryController.cs` → `IDiaryService` / `DiaryService.cs`
- Models `DiaryEvent` (the schedule) and `DiaryEntry` (a write-up). DTOs in `DTOs/Diary/DiaryDtos.cs`.
- Endpoints: see `reference/api-contracts.md` § Diary.

## Frontend
- Page `pages/diary/` at `/diary` (authGuard). Linked from the avatar menu, the mobile
  hamburger, and the Practice Log header. It deliberately has **no** top-level desktop nav
  slot: the header was decluttered on request (see the design-system memory).
- Service `core/services/diary.service.ts`, models `models/diary.model.ts`.
- Recurrence and calendar math in `core/utils/diary.utils.ts` (+ spec).

## Rules
- A class repeats on one or more weekdays (`Weekdays` bitmask, bit 0 = Monday). "Every N weeks"
  counts Monday-based calendar weeks from the start's week, so a Tue+Thu fortnightly class keeps
  both days in the same on-week. `Weekdays = 0` means the start date's weekday.
- **Occurrences are computed, not stored.** `occursOn` in `diary.utils.ts` must stay identical
  to `DiaryEvent.OccursOn` in C#. The server rejects an event entry on a non-occurrence day.
- Day math goes through `addDays` / `daysBetween` (calendar fields / UTC day numbers), never
  ±86400000 ms. "Today" is `toPracticeDateString` (4 AM rollover), same as the Practice Log.
- Editing a class's schedule never touches entries already written. A write-up whose day is no
  longer an occurrence still shows on its day, in the free-entry list, labelled with the class.
- Deleting a class keeps its entries (title copied in). "Stop" sets `EndDate` to the last past
  occurrence instead, which keeps the class and its history listed.
- The page loads the whole diary in one call. Fine at personal-diary scale; add range paging
  (`from`/`to` already exist on the API) if it ever isn't.
- Practice minutes per day come from `GET /practice` via `meaningfulSessions`, shown as a teal
  ring on the calendar. That's a read-only overlay; the diary never writes practice data.
- "Not written up yet" lists past occurrences in the last 14 days without an entry, max 6.

## e2e
`authed.spec.ts`: `/diary` is in the guarded-routes smoke list, and one test writes a free
entry through the UI and deletes it via the API in `finally`. Test ids are in `e2e/README.md`.
