# Section Chips — transcript-inferred VideoSegments for tutorials

Goal: for full-tutorial videos with no `VideoSegments`, transcribe the video and add
topical section chips (label + start/end) so the "Sections" bar renders on the dance page.

## Workflow
1. `python scripts/prep_sections.py <ytid>` → caches metadata + auto-captions, writes `_proto/sec_<ytid>.txt`
   (title, duration, native chapters, condensed timestamped transcript).
2. Read the transcript, infer 4–10 meaningful topical sections (drop pure filler).
   Skip videos under ~3 min or with no real sub-topics.
3. `python scripts/apply_sections.py <videoDbId> "Label@start-end;..." apply` → inserts segments,
   sets `VideoType='tutorial'`. Dry-run without `apply`. Times accept seconds or m:ss.
4. Mark the row below.

Scope chosen by user: **full tutorials first** (titles ILIKE '%tutorial%' or VideoType=tutorial,
no existing segments). 99 distinct YouTube videos / 106 Videos rows. Live DB, no deploy.

## Log
| VideoDbId | YtId | Dance | Status | Sections | Notes |
|---|---|---|---|---|---|
| 17 | 1dQxTwiPQkg | Loose legs | ✅ DONE | 9 | House tutorial; demo case |
| 364 | jFPijt5ocPE | Slide Step | ✅ DONE | 5 | native chapters |
| 297 | ovNk6AFbLfI | Pivot Turn | ✅ DONE | 10 | native chapters |
| 1708 | hBt4BU3CE4U | Tutting | ✅ DONE | 6 | native chapters |
| 301 | __F7mK9-myA | Cross-Step Backward | ✅ DONE | 16 | native chapters (tango ocho) |
| 977 | XZMkyZk9Go8 | Dance for Me | ✅ DONE | 5 | native chapters (afrobeat moves) |
| 1657 | 0dB7JjpBMtI | Windmill | ✅ DONE | 3 | native chapters |
| 315 | 5eXMcG1HvyM | Milkshake | ✅ DONE | 25 | native chapters (long choreo) |
| 698 | -lrINh3JetY | Arm Wave Wide | ✅ DONE | 7 | transcript |
| 404 | EfkgoZbVL98 | The Robot | ✅ DONE | 8 | transcript |
| 980 | Q_Slhxjp3tU | Ikawe | ✅ DONE | 14 | transcript (Cut It choreo) |
| 815 | U5BZPTS_htM | Rumba Alemana | ✅ DONE | 11 | transcript (chapters were promos) |
| 1671 | Rq0ovsiB4MQ | Pirouettes/Fouettés | ✅ DONE | 8 | transcript |
| 1676 | Z5ZKDmc6sNE | Waacking | ✅ DONE | 8 | transcript |
| 957 | ZubfOGRpWRk | Gbe Gbe | ✅ DONE | 8 | transcript (3 amapiano moves) |
| 2111 | 1fGERdWc_6Q | Go Down | ✅ DONE | 8 | native chapters (5 beginner go downs) |
| 2113 | MTMcRWMsvW8 | The Whack | ✅ DONE | 8 | transcript (VersaStyle waacking) |
| 2114 | XXI5YCKAbMA | Overheads | ✅ DONE | 10 | transcript (VersaStyle waacking) |
| 319 | hyxUBMVd0_Y | Waacking | ⏭️ SKIP | – | 40s K-pop clip, no spoken breakdown |
| 2110 | i6TzP2COtow | Balance & Stretch | ⏭️ SKIP | – | 15-min stretch to music, lyrics-only captions |
| 2116 | LRdc1wxBYTY | Punking | ✅ DONE | 10 | transcript (VersaStyle, history + character + music drill) |
| 2115 | z1KObpZM6Lk | Overheads | ⏭️ SKIP | – | 4:44, 0 captions + 0 chapters |
| 2117 | 5AQ2TxY1Tt4 | Waacking Hand Positions | ⏭️ SKIP | – | 1:50 single topic, no text signal |
| 2118 | wfet71YbQi8 | Waacking Warm-Up | ⏭️ SKIP | – | 2:49, no text signal |
| 2119 | fPVgWK6P1ss | Waacking Warm-Up | ⏭️ SKIP | – | 3:59, no text signal |
| 2120 | kpTDmW44lBQ | Waacking Lines | ✅ DONE | 6 | transcript (2:39 but real sub-topics: path, force, wall, music) |
| 2121 | lTZm0GVg6as | Waacking Lines | ✅ DONE | 11 | transcript (Rachel, lines & twirls) — replaced 8 pipeline chips |
| 2122 | ndAZQ4VBV2k | Arm Rolls | ⏭️ SKIP | – | 4:35, 0 captions + 0 chapters |
| 2124 | 1FEOjMPhxLE | Waacking Arm Drills | ⏭️ SKIP | – | 6:09, captions are song lyrics only; pipeline logged no-candidates |
| 2125 | jWq5B8Z3ig4 | Waacking Arm Drills | ✅ DONE | 11 | transcript (basics drills) — replaced 12 pipeline chips |
| 2126 | R8YMW9ypfJI | Show the Music | ✅ DONE | 7 | transcript (Bagsy #1) — conductor's form + hand vocabulary |
| 2134 | kRU9wl7926Q | The Butterfly | ✅ DONE | 11 | transcript (Bagsy #11) — bolos, butterfly, single/alternating |
| 2135 | QK-MSyX4Lns | Three-Point Waack Attack | ✅ DONE | 7 | native chapters (no captions) — adopted, Untitled→Intro |
| 2136 | cTOEgW6NKQw | Waacking Gestures | ✅ DONE | 10 | transcript (Rachel) — the flick, directions, rhythms |
| 2138 | l3PfYPUt_bQ | Waacking Poses | ✅ DONE | 9 | transcript (Versa Style) — R/L/front poses, character, face |
| 2139 | IAEV8KrZ4hY | The Hit | ⏭️ SKIP | – | 1:49 talking-head intro, no discrete moves taught |
| 2140 | ycPeDQUKjq4 | The Hit | ✅ DONE | 11 | transcript (ABM/Dementia) — tutting routine, 8-count breakdowns |
| 2141 | BVLh5Xiuioo | Right Angles | ⏭️ SKIP | – | 3:18, 2min silent freestyle demo + course promo |
| 2142 | wJdGN1gviko | Tutting Stretches | ⏭️ SKIP | – | 2:23 request video, one tip (bent wrists) |
| 2143 | nXnfZ0WjvOg | Tutting Stretches | ⏭️ SKIP | – | 0:54, two wrist stretches only |
| 2144 | iEcQPvvrfNM | Tutting Stretches | ✅ DONE | 11 | transcript (TuTCeption) — 6 hand stretches + native shoutout chapters |
| 2145 | dz3axgdqaIA | Tutting Stretches | ✅ DONE | 5 | transcript — 3 levels of wrist/knuckle stretches |
| 2146 | wegRpQ-V4fM | Wrist Rolls | ⏭️ SKIP | – | 1:14 "1 minute tutorial", one move, no sub-topics |
| 2147 | B0pQQysjOZA | Fixed Points | ✅ DONE | 7 | transcript (TUTdemic) — theory: points recap, orbiting, 3D, recovery |
| 2148 | vOzWGnvtyVk | Fixed Points | ✅ DONE | 4 | native chapters (RYOGA/XTRAP, JP, no captions) — English halves kept |
| 2149 | QISey0UTy7c | Four Body Points | ⏭️ SKIP | – | 2:14, one concept + silent demo, garbled captions |
| 2150 | _IjKj2kteSY | The Four Square | ✅ DONE | 10 | transcript (Icon Sleepy Tut) — four squares one by one + beginner tips |
| 2151 | rX_Unv9M0HA | The Four Square | ✅ DONE | 11 | transcript (Bajio) — salute start, square-by-square, drill, reverse |
| 2152 | OO3Z0ILaONA | The Four Square | ✅ DONE | 10 | transcript (TuTCeption) — breakdown + standing/whole-body variations |
| 2153 | bqGEzcFYpJw | The Grid | ✅ DONE | 9 | transcript (Icon Sleepy Tut) — levels/grid on top of the four square |
| 2155 | c47gWAwQtgY | Box Tuts | ⏭️ SKIP | – | 1:31, song-lyric captions, no spoken breakdown |
| 2165 | bb-ohIks-hM | Hinges | ⏭️ SKIP | – | 2:33, 0 captions + 0 chapters |
| 2170 | 751f7MqhXB4 | 3D Space | ⏭️ SKIP | – | 1:10, one concept (two joints, different planes) |
| 2172 | h8BPawC_iXk | Floor Tuts | ⏭️ SKIP | – | 2:12, one example, garbled captions + silent demo |
| 2173 | FiT3L6q5gr8 | Tutting Patterns | ⏭️ SKIP | – | 6:11 montage, 30s intro then 50 patterns to music |

### Batch 2 — chapter-based (reviewed & adopted)
839 Double Flare · 585 Running Man Variation · 817 Bachata Body Wave · 1665 Tap Dance Basics ·
324 Chest Slide · 448 Moonwalk · 307 Headspin · 827 Blade · 944 Wawo · 760 Toe Touch ·
1 Salsa Basic · 342 Fouetté sauté · 1668 Body Roll — all ✅ DONE.

### Batch 3 — transcript-inferred
434 Body Wave · 1670 Waist Whine · 267 Cuban Motion · 869 Windmill(Hurricane) · 244 Hip Twist ·
309 Arm Wave · 1677 Arm Wave(Steffanina) · 1697 Lasso · 454 Milly Rock · 331 Fouetté · 1679 Hardstyle Shuffle ·
403 Chicken · 663 Rond de Jambe · 1684 3 Beginner Moves · 1709 Tutting · 863 Helicopter · 1608 Pin Drop ·
384 Heel Toe · 1707 Tutting Combo · 256 Honey Dipper · 910 Gbe Body · 1702 Ska · 463 Waacking Pt4 ·
799 Bachata Footwork (38-min combo, 11 sections) — all ✅ DONE.

**Total this session: ~51 videos given section chips (72 videos now have segments, was 21).**

### Skipped (no usable signal — would need visual/multimodal)
- 1686 "10 Bachata Moves", 325 Bounce Back, 457 The Bop, 807 The Wave, 820 Airfreeze,
  385 Flicks, 1682 Heels Dance Basics, 1704 Meneo, 1684-area — music montages or no captions/chapters.
- 8mWyE6aBHio (617–621) multi-dance montage; h3DSYn2jIKE (358/433/464/916) broken fetch (dur 0).
- Sub-4-min single-move clips left as-is (one move, no sub-topics needed).

### Full-catalog expansion 2026-06-29 (beyond tutorial-titled)
Triaged ALL 304 distinct chip-less YouTube videos (`triage_meta.py` → `_proto/triage_meta.tsv`).
Of 95 single-dance videos with real content: **53 clean-chapter** (adopted via `clean_apply.py`,
which title-cases ALL-CAPS, renames Untitled→Intro, drops promo chapters), **5 descriptive-fragment
chapters**, **17 transcript-inferred** (incl. the 38-min "Jamaican Dance Moves" → 4 named moves, and
the 22-min salsa workout). **147 videos now have segments** (was 21).

Excluded (NOT chipped): 30 multi-dance montages (→ "In this video" chapters feature handles those);
11 long no-caption/no-chapter; wrong-domain mis-sourced (db1580 figure-skating, db1581 boxing jump-rope,
db1594 golf); music videos/performances (737 Pitbull, 913 K9, 689 JumpStyle, 792/1686/oj 25-move
bachata montages); garbled-caption (1710 Portuguese auto-translate); talk-show (316 Juju). Notation-/
Turkish-messy chapters (285/286/276/369) left. New helpers: `triage_meta.py`, `clean_apply.py`.

### Re-source + short-clip pass 2026-06-29
**Re-sourced 3 wrong-domain videos** (the only ones catalog-wide — scanned cached YT titles): dance 1635
Forward Cross Over (was figure-skating → House cross-step `_HdLEWGpxEc`), 1650 Forward Hip Bump
(was golf → `CtC6GB5XOuk`), 1637 Heel-Toe… (was boxing → heel-toe `sFvnVk9UFv4`). All had zero user
data/segments. Detached bad video + attached correct tutorial (non-destructive). 2 chipped; cross-step
left unchipped (music-only captions). **NOTE: dance 1637 "Heel-Toe, Heel-Toe, Toe-Heel, Toe-Heel" is a
fabricated duplicate among ~10 heel-toe dances — flagged for user to delete/merge.**

**Short single-move clips** (167 total): 11 adopted 2-chapter, 58 heuristic "thin" chips via
`thin_chips.py` (Intro / Tutorial / [Practice with music] / [Outro] from spoken cues). Skipped 92 that
are <90s or no-caption, + 5 too-sparse/performance. **218 videos now have segments (was 21).**

### Full video QA audit 2026-06-29
Integrity clean: 727 videos, 0 null IDs, 0 dances w/o videos, 0 bad segment timings (start≥end /
end>duration), 0 dup ytid-per-dance. Deleted fabricated duplicate dance 1637 (no user data).
**Embeddability scan** (oembed on all 374 distinct YT ids, confirmed via `playable_in_embed`): found
**4 public-but-embedding-disabled** videos (broken in the on-site iframe player). `check_alive.py` added.
- Re-sourced 3 single-dance ones with embeddable equivalents: 822 Footwork→`9m5HftmTcJI` (chapters),
  848 Barrel Roll→`WOVOtEP9pcA` barrelmill (chips), 841 Bachata Body Wave→`30F5806xV4k` (garbled
  captions, left unchipped).
- `xWiAh_EizqI` (Authentic Jazz Vocabulary montage, 24 jazz dances, non-embeddable): per user, re-sourced
  EACH individually with an embeddable dedicated tutorial. **19/24 done** (verified `playable_in_embed=True`
  before attaching). **5 had no dedicated embeddable match — left on the montage: Cross Over, Skating,
  Groove Walk, Rond, Stomps** (still link-out; revisit if standalone tutorials surface). New re-sourced
  jazz videos not yet chipped (mostly short dedicated clips; daily detector will surface any worth chipping).

### Trending-styles expansion 2026-06-29 (new videos + chips)
Added **38 new dances** (37 YouTube + 1 TikTok) across thin + new styles, all embeddability-verified
(`playable_in_embed=True`) before attaching, then chipped. New **Styles**: Amapiano(28), Shuffle(29),
Litefeet(30); new **MusicalStyle**: Amapiano(16). Existing thin styles boosted: Afrobeats 6→13,
Dancehall 2→8, Jazz 8→12, Vogue 8→12, Contemporary 5→8, Flamenco 2→5, Tutting 2→3.

- **27/37 new YouTube videos chipped** (11 native-chapter adopt via `chapters_spec.py`, 16
  transcript-inferred) + Contraction added later = **28 chipped**. Scripts added: `trend_search.py`,
  `verify_picks.py`, `insert_picks.py` (state in `_proto/picks_verified.tsv`, `_proto/inserted.tsv`).
- New dances (dance/video): Gwara Gwara 1714/1746 · Azonto 1715/1747 · Legwork 1716/1748 ·
  Sekem 1717/1749 · Pilolo 1718/1750 · Dutty Wine 1719/1751 · Gully Creeper 1720/1752 ·
  Nuh Linga 1721/1753 · Willie Bounce 1722/1754 · Bogle 1723/1755 · Genna Bounce 1724/1756 ·
  Pas de Bourrée 1725/1757 · Fan Kick 1726/1758 · Chaîné Turns 1727/1759 · Pivot Step 1728/1760 ·
  Duckwalk 1729/1761 · Hand Performance 1730/1762 · Old Way Vogue 1731/1763 · Spin and Dip 1732/1764 ·
  Contraction 1733/1765 · Floor Roll 1734/1766 · Spiral 1735/1767 · Zapateado 1736/1768 ·
  Braceo 1737/1769 · Floreo 1738/1770 · King Tut 1739/1771 · Bacardi 1740/1772 · Pouncing Cat 1741/1773 ·
  Zekethe 1742/1774 · T-Step 1743/1775 · Charleston Shuffle 1744/1776 · Spongebob Shuffle 1745/1777 ·
  Cutting Shapes 1746/1778 · Chicken Noodle Soup 1747/1779 · Toe Wop 1748/1780 · Rev Up 1749/1781 ·
  John Vuli Gate 1750/1782.
- **Not chipped (9)**: 5 sub-80s single-move clips (Sekem, Genna Bounce, T-Step, Chicken Noodle Soup,
  John Vuli Gate); King Tut (video is a series *intro*, no move taught); Toe Wop / Old Way Vogue /
  Chaîné Turns (no captions AND no chapters). All match the find-chips SKIP rules.
- **TikTok (first 5 on the platform — chips N/A, clips too short)**: new dance "5 Easy Afrobeats Steps"
  1751/1783 (`7500003770143837442`); + secondary demo clips on Bacardi 1740 (`7506248734259334406`),
  Pouncing Cat 1741 (`7465787459515780357`), Azonto 1715 (`7367070554966232326`), Zekethe 1742
  (`7491712245194427650`). All fetched OK via yt-dlp.
- Dedup: pre-existing "Shaku Shaku" (929, Hip-hop) already held the same ytid — deleted my dup (1713),
  tagged 929 with Afrobeats instead. Contemporary "Spiral" kept distinct from the House "Spiral" (411).
- **Totals after: 746 dances / 769 videos / 1381 segments.** Verified live via `/api/videos/dance/<id>`.

### Trending-styles expansion — Round 2 (2026-06-29)
Added **26 more dances** (all YouTube, embeddability-verified) + **2 more TikToks**, plus new **Style K-Pop(31)**.
Same pipeline (`trend_search2.py`, `verify_picks2.py`, `insert_picks.py`). **19/26 chipped** (6 native-chapter
adopt, 13 transcript-inferred). New dances 1752–1777 / videos 1788–1813:
Mnike · Sbhujwa · Vrrr · Zenzele (Amapiano) · Running Man Shuffle · V-Step · Diamond Step · Hard Style (Shuffle) ·
Get Lite · Bad One (Litefeet) · Soapy · Kupe (Afrobeats) · Tek Weh Yuhself · Wacky Dip · Skip To Ma Lou ·
Row Di Boat (Dancehall) · Catwalk · Floor Performance (Vogue) · Jazz Pirouette (Jazz) · APT. Challenge ·
Magnetic (ILLIT) · Supernova (aespa) (K-Pop) · Floorwork · Tilt (Contemporary) · Marcaje · Vuelta (Flamenco).
- **Not chipped (7)**: Sbhujwa / Soapy / Row Di Boat / Floorwork / Marcaje (no captions+no chapters),
  Hard Style (captions too sparse), Skip To Ma Lou (105s single move). All match SKIP rules.
- **Dedup**: dropped Chassé / Harlem Shake / Pas de Chat (exist elsewhere); tagged existing Shoki(945)
  Afrobeats instead of duplicating. Swapped dead-end searches (TwaTwa/Mavusana/Tap In/Gwo Gwo Gwo) for
  Mnike/Zenzele/Vrrr.
- **TikTok**: APT. full tutorial + challenge clips added to dance 1771 (K-Pop now has TikTok too).
- **Cumulative after both rounds: 772 dances / 797 videos / 1533 segments / 7 TikToks.** Verified live.

### Trending-styles expansion — Round 3 (2026-06-29)
Added **18 more dances** (YouTube) + **4 more TikToks**, plus new **Styles Heels(32) & Reggaeton(33)**.
**14/18 chipped** (7 native-chapter, 7 transcript). New dances 1778–1795 / videos 1816–1833:
Heels Walk · Heels Floorwork · Heels Body Roll · Hair Flip (Heels) · Reggaeton Basic · Dembow ·
Reggaeton Hips (Reggaeton) · Whiplash (aespa) · Smart (LE SSERAFIM) · How Sweet (NewJeans) ·
Drip (BABYMONSTER) · Sticky (KISS OF LIFE) (K-Pop) · Heel Toe (Shuffle) · Tshwala Bam · Umlando (Amapiano) ·
Rush · Ginger (Afrobeats) · Pon Di River (Dancehall).
- **Not chipped (4)**: Heels Walk / Dembow / Reggaeton Hips / Ginger (no captions+no chapters).
- **Dedup**: dropped Cross Step (exists, Hip-hop); dropped dead-end searches Perreo/Zapateo/Phonk Shuffle/Out & Bad.
- **TikTok**: Heels choreo on Heels Floorwork(1779) & Heels Body Roll(1780); reggaeton perreo on
  Reggaeton Basic(1782) & Dembow(1783).
- **Cumulative after 3 rounds: 790 dances / 819 videos / 1634 segments / 11 TikToks / 6 new styles**
  (Amapiano, Shuffle, Litefeet, K-Pop, Heels, Reggaeton). Verified live.

### Trending-styles expansion — Round 4 (2026-06-29, double batch)
Added **35 dances** (YouTube) + **2 TikToks**, plus new **Styles Twerk(34) & Jersey Club(35)**.
**27/35 chipped** (11 native-chapter, 16 transcript). New dances 1796–1831 / videos 1838–1873 across:
Twerk (Basic Twerk, Twerk Bounce, Booty Pop) · Jersey Club (Bounce, Top Rock, Footwork) ·
K-Pop (Armageddon, Super Shy, Queencard, Love Dive, OMG → now 13) · Heels (Heels Spin, Knee Spin) ·
Reggaeton (Shoulders, Sandungueo) · Shuffle Spin · Litefeet (Swiss Drop, Hat Trick) · Amapiano (Sgija) ·
Afrobeats (Buga, Soso) · Dancehall (Summer Bounce, Gas) · Jazz (Switch Leap, Pique Turn) · Tap (Cramp Roll,
Shuffle Ball Change) · Vogue (Death Drop) · Flamenco (Llamada) · Contemporary Leap · Salsa Shines ·
Hip-hop (Nae Nae, Two Step, Whip, Stanky Legg).
- **Not chipped (8)**: Reggaeton Shoulders / Sandungueo / Death Drop / Two Step (no captions); Cramp Roll /
  Shuffle Ball Change (sparse captions); Sgija (challenge chant captions); Stanky Legg (garbled auto-translate).
- **Dedup**: Dougie & Time Step already existed → dropped; **Cat Daddy already existed in Hip-hop → deleted my
  dup (1828)** (insert_picks per-style slug gave it `cat-daddy-2`, the tell). Dropped dead-end searches
  (Gum Sole, Heels Hip Sway, Shuffle Slide, Pelo). Whip's first video (glIBSSiCM3Y) failed to fetch → swapped.
- **TikTok**: Jersey Club on dance 1799; twerk tutorial on dance 1796.
- **Cumulative after 4 rounds: 825 dances / 856 videos / 1811 segments / 13 TikToks / 8 new styles**
  (Amapiano, Shuffle, Litefeet, K-Pop, Heels, Reggaeton, Twerk, Jersey Club). Verified live.

### Trending-styles expansion — Round 5 (2026-06-29)
Added **32 dances** (YouTube) + **2 TikToks**, plus new **Styles Bachata(36), Soca(37), Brazilian Funk(38)**
(+ new MusicalStyles Bachata(17), Soca(18)). **27/32 chipped** (9 native-chapter, 18 transcript).
New dances 1832–1864 / videos 1876–1908 across: Bachata (Basic, Side Step, Turn, Dip) · Soca (Wine, Wave,
Bumper, Footwork) · Brazilian Funk (Passinho, Rebolation) · K-Pop (Spicy, Hype Boy, Ditto, Kitsch,
Antifragile → now 18) · Jersey Club (One Leg Get Back, KB Bounce, Sharp Bounce) · Heels (Strut, Chair Dance) ·
Twerk (Heel Twerk) · Amapiano (Ke Star, Phuze) · Afrobeats (Calm Down, Unavailable) · Tap (Buffalo, Wing) ·
Krump (Jab, Chest Pop) · Cumbia · Salsa Cross Body Lead · Attitude Turn.
- **Not chipped (5)**: Bachata Basic / Rebolation / Ke Star / Phuze / Sharp Bounce (no captions+no chapters).
- **Mis-source caught & removed**: "Beat Drop" (Brazilian Funk) — BOTH candidate videos were music-**production**
  tutorials (FL Studio/BPM), not dance (the "brazilian funk how-to" search is dominated by producers). Deleted
  the dance; Passinho + Rebolation cover the style. Lesson: verify the video actually teaches *dancing*.
- **Dedup**: Mambo / Shim Sham / Stomp / Suzie Q already existed → dropped. Bachata Body Wave already exists (841).
- **TikTok**: Bachata sensual on dance 1832; soca whine-up on dance 1835.
- **Cumulative after 5 rounds: 857 dances / 890 videos / 1987 segments / 15 TikToks / 11 new styles**
  (Amapiano, Shuffle, Litefeet, K-Pop, Heels, Reggaeton, Twerk, Jersey Club, Bachata, Soca, Brazilian Funk).
  Verified live.

### Trending-styles expansion — Round 6 (2026-06-30)
Added **22 dances** (YouTube), plus new **Styles Kizomba(39), Afro House(40), Gqom(41)** (+ MusicalStyles
Kizomba(19), Afro House(20), Gqom(21)). **18/22 chipped** (9 native-chapter, 9 transcript). New dances
1865–1886 / videos 1911–1932: Kizomba (Basic, Saida, Tarraxinha) · Afro House (Footwork, Bhenga) ·
Gqom (Vosho, Gqom Dance) · Breakdance (Toprock) · Street/Locking (Locking Basics, Wrist Rolls, Whichaway) ·
House (House Jack, Loft) · K-Pop (Pink Venom, Shut Down, Baddie, Boom Boom Bass → now 22) · Tap (Pullback) ·
Popping (Popping Basics, Waving) · Afrobeats (Network, Sare).
- **Not chipped (4)**: Gqom Dance / Loft / Popping Basics (no captions); Sare (dance-class, captions too sparse).
- **Dedup**: 6-Step, Baby Freeze, Cabbage Patch, Chair Freeze, Paddle Turn, Reject, Skate, Smurf, Wu-Tang
  already existed → dropped (catalog already deep in hip-hop/breakdance classics). Snake dropped (weak matches).
- No TikToks this round (YouTube-only).
- **Cumulative after 6 rounds: 879 dances / 912 videos / 2097 segments / 15 TikToks / 14 new styles.** Verified live.

### Trending-styles expansion — Round 7 (2026-06-30, STRETCHING focus)
User asked (with a Browse screenshot) to **focus on stretching** — the Stretching style (id **23**) had only **1 dance**.
Added **15 dances** (YouTube, all embeddability-verified), **all 15 chipped** (125 segments). Stretching now **16 dances**.
New dances 1887–1901 / videos 1933–1947: Front Splits · Middle Splits · Oversplits · Backbend · Bridge Pose ·
Back Flexibility · Hamstring Stretch · Hip Openers · Pancake Stretch · Needle Scale · Shoulder Mobility ·
Ankle & Foot Mobility · Dynamic Warm-Up · Cool-Down Stretch · Spine Mobility.
- **No music tag** on these (matches existing dance 1711) — used `insert_stretch.py` (skips DanceMusicalStyles,
  takes per-dance Difficulty). Repurposed the picks `music` column as **difficulty** (1 beg / 2 int / 3 adv).
- Chips: 7 native-chapter (clean), 2 condensed (Ankle 19→11, Cool-Down 27→13), 2 subdivided (Shoulder, Dynamic
  Warm-Up had too-few chapters), 4 transcript-only (Front Splits, Needle, Spine, Back Flexibility — its chapters
  were background-music track names, ignored). Per-dance segs 5–13.
- **Dedup**: avoided name collisions with existing Arabesque penchée(688), Parallel Quad Stretch(1455),
  Balance & Stretch(1323), The Ankle Bounce(701). Dropped redundant Splits Warm-Up / Active Flexibility /
  Contortion Basics (overlapped the splits/back entries). No new Style/MusicalStyle, no TikToks.
- **Cumulative after 7 rounds: 894 dances / 927 videos / 2222 segments / 15 TikToks / 14 new styles.** Verified live (API).

### Trending-styles expansion — Round 8 (2026-06-30, STRETCHING focus #2)
User said "More" → second stretching pass. Added **16 dances** (style 23), **all 16 chipped** (124 segments).
Stretching now **32 dances**. New dances 1932–1947 / videos 1978–1993: Deep Splits Stretch · Full Body Mobility
Flow · Hip Flexor Stretch · Frog Stretch · Pigeon Pose · Lizard Pose · Couch Stretch · Calf Stretch ·
IT Band & Glute Stretch · Lower Back Relief · Neck & Traps Release · Wrist & Forearm Mobility ·
Thoracic Rotation · Morning Mobility · Flexibility for High Kicks · Jefferson Curl.
- Chips: 11 native-chapter (clean), 5 transcript/subdivided (Lizard, IT Band, Morning = no chapters; Calf, Neck =
  too-few chapters). Per-dance segs 4–13.
- **⚠️ Tooling gotcha hit + fixed**: `cp picks_verifiedN.tsv picks_verified.tsv && python insert_*.py` read a
  **stale** picks_verified.tsv (sync-lag on the OneDrive-backed repo path) — re-inserted Round 7 twice as
  `-slug-2` dupes (dances 1902–1916, then 1917–1931). Both batches deleted before chipping (no user data; no
  `UserDances` table exists). Fix: `insert_stretch8.py` **inlines the picks** (no external TSV read). Use the
  inline pattern, not the cp-then-read pattern, on this machine.
- No new Style/MusicalStyle, no TikToks. Dedup clean (existing Frog Pose/Neck Roll/Wrist Rolls are different moves).
- **Cumulative after 8 rounds: 910 dances / 943 videos / 2346 segments / 15 TikToks / 14 new styles.** Verified live (API).

### Trending-styles expansion — Round 9 (2026-06-30, STRETCHING focus #3)
User said "Continue and more" → third stretching pass. Added **14 dances** (style 23), **12/14 chipped** (105 segments).
Stretching now **46 dances**. New dances 1948–1961 / videos 1994–2007: Ballet Flexibility Workout · Bedtime
Stretch · Cobra Stretch · Camel Pose · Wheel Pose · Inner Thigh Stretch · Deep Squat Mobility · Chest Opener ·
Leg Extension Hold · Hip CARs · Daily Full Body Stretch · PNF Stretching · Cossack Squat · Resistance Band Stretch.
- Chips: 9 native-chapter (Chest Opener 16→12, Camel 12→7 condensed), 3 transcript (Leg Extension Hold, Hip CARs,
  Daily Full Body Stretch). Per-dance segs 3–14.
- **Not chipped (2)**: Bedtime Stretch (no captions, no chapters) · Resistance Band Stretch (no chapters, captions
  too sparse — "no talking" music video).
- Used `insert_stretch9.py` (**inlined picks**, no TSV read — the fix for the round-8 stale-file dupe bug; clean this time).
- Dedup-checked names vs full table (avoided existing Butterfly/Developpé/Handstand/Camel Walk — used distinct
  names Butterfly→Inner Thigh, Leg Extension Hold, Camel Pose). Dropped Standing Splits / Side Body (only weak
  or core-workout matches). No new Style/MusicalStyle, no TikToks.
- **Cumulative after 9 rounds: 924 dances / 957 videos / 2451 segments / 15 TikToks / 14 new styles.** Verified live (API). No `-N` dupe slugs.

### Trending-styles expansion — Round 10 (2026-06-30, GENERAL broad ~3x batch)
User: "Even more random videos... find general videos as well. Also 3x more." Pivoted off stretching to a broad
cross-style batch. **44 new dances + 49 videos** (dances 1962–2010), **33/49 chipped** (~237 segments). Spanned
**15 styles**: Folk/World (12: Belly Dance Hip Drop/Shimmy/Figure 8/Snake Arms, Dabke, Tahitian Otea, Capoeira
Ginga, Tinikling, Kathak Spins, Irish Jig, Hula, Country Two-Step), Tap (5: Tap Wings, Shuffle Off to Buffalo,
Shim Sham, Maxie Ford, Paddle and Roll), Contemporary (4: Floor Work, Lyrical, Tilt Jump, Floor Rolls), Ballroom
(Viennese Waltz, Waltz Natural Turn, Tango Promenade), Swing (Lindy Hop Swingout, Balboa, Hustle), Latin (Gancho,
Samba Whisk, Bolero), + Heels, Afrobeats (Ndombolo, Coupe-Decale), Bhangra (Bollywood, Garba), Dancehall (Gallis,
Wine), Bachata (Sensual, Footwork), Kizomba (Virgula), Reggaeton (Perreo), Jazz (Jazz Funk), Flamenco (Sevillanas).
- **Used `insert_general10.py`** (inlined picks, WITH music tag + per-dance difficulty — general dances need music).
- **Heavy dedup**: 34 of original 53 candidates already existed (catalog deep in ballroom/Latin/swing/tap/K-pop/
  recent-K-pop) → replaced with niche/world picks. Garba re-sourced (first pick had embedding disabled).
- **5 same-style dupes slipped past dedup** (West Coast Swing, Salsa Shines, Bachata Dip, Pas de Bourree, Stag Leap
  — got `-2` slugs). Instead of deleting, **re-parented each new video onto the existing same-named dance** as a
  2nd instructor take (soft-dupes are a feature per user), then deleted the 5 empty dupe dances.
- Not chipped (16): short single-move clips (<~3.5 min) or no captions/chapters (Jazz Funk, Reggaeton Perreo,
  Heels Choreography, Tilt Jump, Salsa Shines, etc.).
- **Cumulative after 10 rounds: 968 dances / 1006 videos / 2688 segments / 15 TikToks / 14 new styles.** Verified live (API). Videos crossed 1000.

### Trending-styles expansion — Round 11 (2026-06-30, GENERAL broad #2, world/folk)
User: "Find more." **39 new dances + 40 videos** (dances 2011–2050), **30/40 chipped** (~203 segments). Heavy on
world/folk: Haka, Sirtaki, Tarantella, Kalbeliya, Mexican Folklorico, Jarabe Tapatio, Adowa, Kpanlogo, Soukous,
Kuduro, Bharatanatyam Adavu, Highland Fling, Clogging, Hopak; + Latin (Salsa Enchufla/Setenta/Cuban Dile Que No,
Tango Boleo/Sacada/Corte, Milonga, Cha Cha New York, Rumba Walks, Samba Voltas), Ballroom (Foxtrot Feather,
Quickstep Lock Step, Jive Kicks), Swing (Jitterbug, Collegiate Shag, Boogie Woogie), Tap (Riff, Flaps, Scuff),
Ballet (Grand Jete), Vogue (Spins and Dips), Soca (Chipping), Bhangra (Dandiya Raas), Belly (Undulation, Maya).
- `insert_general11.py` (inline picks). 17 dedup collisions dropped up front; 4 picks re-sourced (3 videos went
  "not available" between search and verify, 1 embedding-disabled) — **always re-verify right before insert**.
- 1 same-style dupe (Bachata Turn) re-parented onto existing dance 1834 as 2nd take; dupe row deleted.
- Not chipped (10): no-caption "no talking" videos or sub-~3.5 min single-move clips (Sirtaki, Tarantella, Jarabe,
  Dandiya Raas, Adowa, Kpanlogo, Kuduro, Salsa Enchufla, Boogie Woogie, Hopak).
- **Cumulative after 11 rounds: 1007 dances / 1046 videos / 2891 segments / 15 TikToks / 14 new styles.** Verified live (API). Dances crossed 1000.

### Full video-quality audit + cleanup (2026-06-30)
User: "go through all stored videos, find low-quality ones (really short, bad/no chips, not in correct place)."
Audited all 1,046 videos (698 distinct YT ids) via `audit_videos.py` / `fetch_durations.py` / `check_alive.py`.
Findings + fixes (all defect targets had **zero user data**):
- **Embeddability clean** — only known `xWiAh_EizqI` jazz montage remains. Big vocabulary montages
  (jAIwJd2tQo0 etc.) correctly per-move sliced via `StartTime` — not defects.
- **8 duplicate dances deleted** (round 10–11 dupes that got the identical video as an older dance):
  Heels Hair Flip, Floor Rolls, Vogue Spins and Dips, Tap Wings, Locking Basics, Salsa Cross Body Lead,
  Krump-"Attitude", Jazz-"Heels Basics". Cross-Body Lead's 6 chips copied onto the kept dance first.
- **1 duplicate video ROW deleted** (Pas de Bourrée d1725 had `d5-TKHTOTdU` twice).
- **4 re-sourced** to verified-embeddable tutorials: Knee Slide d446, The Slide d477, House "Spiral"
  d411 (was a Contemporary clip), Backward Shuffle d1639. Scripts `resource_search.py`/`resource_apply.py`.
- **2 fabricated montage-artifact dances deleted** (Lift-Off, Small Thing — generic kids routine, not real moves).
- **Chipped 14 long (≥4 min) no-chip tutorials** (`batch_prep.py` triage → 20 chippable / 55 no-signal):
  8 chapter-adopt (En pointe 10, Half Break, Tap Steps in Place, Fishtail, Knee Slide, Tango Backward
  Walk, Free Style Salsa, Dancer's Stretching Routine 11) + 6 transcript-inferred (Cultural Dance/African
  clock, Lock Turn, Dembow, Tahitian Otea, Capoeira Ginga, Hula Basics). Skipped Heels Walk (1 giant
  chapter), Stag Leap (anatomy chapters), Loko Loko/Bachata Dip/Bachata Body Wave/Juju (garbled/lyrics/talk).
- 50 no-signal videos appended to `_proto/chip_skip.tsv`.
- **Totals after: 997 dances / 1035 videos / 2924 segments / 15 TikToks / 461 videos chipped.** Verified live.

### Tutting sweep + catalog 0-seg pass 2026-06-30
- Tutting (#1710) already well covered (vids 1706/1707/1708/1709 chipped 3–8); the 3 remaining
  tutting tutorials (h98tavLjL8o garbled PT captions, YMrANzoXy-c 0:25, qhc_VouKj4g 0:54/no-caps)
  were already in `chip_skip.tsv` — confirmed still correct.
- Broadened to all 30 tutorial-type 0-seg videos not yet skipped → triaged via `prep_sections`.
- **Chipped 7 transcript-inferred** (4–6 sections each, verified live via API):
  Backward Shuffle d1639 (v1583), Argentine Tango Gancho d1963 (v2009), Balboa Basic d1965 (v2011),
  Shuffle Off to Buffalo d1969 (v2015), Tarantella d2013 (v2059), Jarabe Tapatio d2016 (v2062),
  Salsa Enchufla d2023 (v2069).
- **3 skipped** (no usable section structure): King Tut v1771 (program promo intro, no move),
  Skip To Ma Lou v1802 (garbled lyric captions), Sgija v1856 (hype-callout challenge).
- **16 no-caption + 4 TikTok-fetch-fail rows appended to `_proto/chip_skip.tsv`** (no text signal;
  flagged "needs multimodal" for a future watch-the-video pass).

### 10x catalog sweep + multimodal pass 2026-07-01
Goal: maximize chips across as many dance categories as possible.
- **Widened scope to ALL 0-seg full videos (both `tutorial` + `steps` types)** — 217 total, 104 not-yet-skipped,
  93 fetchable. Batch-triaged via `prep_sections` (`_proto/_cand3_triage.tsv`). Most `steps` rows are genuine
  sub-90s single-move clips → correct to skip.
- **Chipped 5 from captions/chapters**: Waltz Jump v369 (chapters), Quickstep v276 (chapters),
  6-Step v818, Side-to-Side/Charleston v1573, Popping Basics v1929 (en auto-sub pulled via yt-dlp).
- **`p2JrE6JICKk` = 31-chapter shuffle-moves compilation wrongly attached to 6 unrelated dances**
  (Scrape/Ankle Bounce/Pocket Drop/Knee Slide Sway/Fwd Knee Slide/Fwd Shuffle) → wrong-video, fix-videos
  territory, not chipped.
- **Multimodal contact-sheet pipeline** (yt-dlp low-res dl → `ffmpeg fps=1/12,scale,tile=5x4` → read one
  tiled PNG/video). Verdict: works great ONLY when the video burns on-screen move labels.
  - **Chipped 1**: Old Way Vogue v1763 (10 segs) — richly text-labeled arm-drills tutorial.
  - **9 skipped after eyeballing** (continuous performance/class footage, no labels): Kuduro, Sbhujwa,
    Toe Wop, Soapy, Row Di Boat, Gqom, Dancehall Gallis, Sirtaki, Loft(403). Notes updated in `chip_skip.tsv`.
- **This session total: 6 videos chipped** (13 across the conversation). Removed 2 now-chipped rows from skip.
- **Totals after: 1036 videos / 475 chipped / 2996 segments.** Verified live via API.

### Queue run 2026-07-13 (multimodal)
- **2026 / 3gBbvQ_mgjw "Heels Choreography" (d1980) ✅ DONE — 8 segments via contact-sheet read.**
  No captions + no chapters, but the video burns on-screen move labels (the chippable multimodal case):
  Intro / The Walk / Hip Slide / Hip Deep Slide / Hair Whip (on-screen typo "Hair Wripe") /
  Go Down + Switch / Combo / Outro. Verified live via API.
- Removed stale `chip_skip.tsv` row `1682 3gBbvQ_mgjw` — that Video row no longer exists in the DB
  (same ytid, now only on video 2026, which is chipped).

<!-- CHIP-QUEUE:START -->
## Auto-detected chip queue _(last checked 2026-11-30 09:00)_

1741 tutorial video(s) awaiting section chips (0 new since last check):

| VideoDbId | YtId | Dance |
|---|---|---|
| 2155 | c47gWAwQtgY | Box Tuts |
| 2165 | bb-ohIks-hM | Hinges |
| 2170 | 751f7MqhXB4 | 3D Space |
| 2172 | h8BPawC_iXk | Floor Tuts |
| 2173 | FiT3L6q5gr8 | Tutting Patterns |
| 2175 | 5QkCBJ1GJtc | Tutting Combo |
| 2177 | lQgGOEcs6Is | Tutting Musicality |
| 2183 | y2H95jnZf0Y | Digits |
| 2197 | vbaCmDvrFxw | Ballroom Herstory |
| 2198 | cL5uGHqhnYw | Ballroom Herstory |
| 2202 | cL5uGHqhnYw | Ballroom Categories |
| 2207 | y3Uk_ZxiLV0 | Vogue Musicality |
| 2214 | gbtpL86VLHE | Arms Control |
| 2219 | D-s3gsiKpDM | Vogue Fem Dramatics |
| 2229 | ln8msNBsWk0 | Hand Performance |
| 2233 | DcNz6mbir93 | Waacking Arm Drills |
| 2248 | Y9zWV-Slz6I | Drop it Low |
| 2278 | 611BmoPoo8s | Creep |
| 2296 | pJYwmLxTHFE | The Dab |
| 2300 | fo1XNw1LG-o | Heel Toe Snake |
| 2307 | 6fkq5MBLD0M | Spongebob Shuffle |
| 2312 | Qj2TevFCLkw | Middle Splits |
| 2320 | PLAWTUKO2Vk | Carlton |
| 2347 | NtBqKGXtZSg | Toe Taps |
| 2358 | sFpcX-MCcEY | La Gozadera |
| 2363 | Y3Wzzjs9ih8 | Pa' Lante |
| 2366 | mhQDOPyxX8g | The Watusi |
| 2377 | S2AJ3tAAjyc | Criss Cross Hop & Tap |
| 2383 | qujbNH7Nmek | Mashed Potato |
| 2384 | 2jOtqCJn9mI | Fan Motion |
| 2401 | VEE5qqDPVGY | Real Love |
| 2429 | 9uFWjzalOqY | Vosho |
| 2434 | 11AFA96QYq4 | Clogging |
| 2442 | oFgER9x40ww | Light Jig Step |
| 2443 | wwDCOPfl6QM | La Cucaracha |
| 2469 | 4S2aouJNw4U | Pony |
| 2470 | nR393C6ZBos | Floorwork |
| 2471 | GOi5mI8PXC0 | Tinikling |
| 2478 | gBosbQE6fJA | Pancake Stretch |
| 2482 | Dw7ciI4zGxM | Arabesque penchée |
| 2485 | yfw_CtVSIFg | Bourrée Turns |
| 2491 | b1RDLjz18FM | Adagio |
| 2492 | U8DIVLMy8Ko | Rebolation |
| 2502 | qCB2PuyuIVc | Toprock |
| 2524 | vaGje2kxSxc | Floor Roll |
| 2532 | UvGzR_FL1_I | Gully Side Step |
| 2541 | DgsxAbSZJoA | Eagle Slide |
| 2554 | 4_JiMsHziIs | Scarecrow |
| 2555 | Jz_E6fw7aFY | Stomp off |
| 2564 | 0rUlUYuEGSU | Suzie Q |
| 2579 | PKlHW3O7Sno | Struttin' |
| 2580 | Pso2jln-clQ | Shish-ka-boom-ba |
| 2581 | bCWwrxsJ1dk | Slip Slops |
| 2582 | 4TtBNA9IY0E | Spank the Baby |
| 2597 | Y6ZoL3T-IrU | Tarantella |
| 2603 | fBMZGO9KVOc | Choppa Style |
| 2607 | VOPxjh9AqPI | Contraction |
| 2637 | F5f-_AbJ8dg | Adowa |
| 2666 | FM6NtPhb5-w | Sandungueo |
| 2670 | RrWEFLUs1vs | Spine Mobility |
| 2678 | P_kkfQf0mRc | Sirtaki |
| 2686 | M7CpRZSVxVc | Lizard Pose |
| 2694 | __W4nJoHhAM | Fouetté à terre |
| 2707 | hI4b_9h9LtY | The Pause |
| 2708 | CdsFZiQy9Ik | Soapy |
| 2721 | AsPhnlXehBk | Flamenco |
| 2744 | 7I1o4j3y_OM | The Monkey |
| 2745 | YeHiFAZuVFo | Side to Side |
| 2746 | aHmg2mz3iGk | Air Walk |
| 2747 | 6xQWrMAA7Ok | Finger Tutting |
| 2748 | VCX1mNfTnx0 | Arm Wave |
| 2749 | xSx8nM4DFOE | Cutting Shapes |
| 2750 | Abr7dcDWi6w | Digits |
| 2751 | swId_MFHywI | Windmill |
| 2752 | aFNkd_enNSE | Pirouette |
| 2753 | p6bKa71orKM | Running Man Moonwalk |
| 2754 | 5oyHLOCRT9s | Charleston & Running Man |
| 2755 | CWBnVvu1AZw | Indian Step |
| 2756 | DP6bcKxICUU | Pin Drop |
| 2757 | TZ7Bj3U1bLA | Pin Drop |
| 2758 | NFA2zS7kFoU | Tutting Combo |
| 2759 | 0XZv7yiUp5Y | Tutting Combo |
| 2760 | lG5lHyED9vE | Arabesque |
| 2761 | IkY14yMcwNQ | Box Step |
| 2762 | a2vUbKRDlK4 | Box Step |
| 2763 | lX72V7PdsyU | The Body Roll |
| 2764 | z18_WjvyQng | Contemporary |
| 2765 | omiX9MSev5I | Contemporary |
| 2766 | eNgNguYdpWI | Country Swing Basics |
| 2767 | EvY6kEzQick | Country Swing Basics |
| 2768 | J3zduXV3p58 | Sous Sous |
| 2769 | 6OVuJivtChA | Soca Wine |
| 2770 | Si0gCLzrebE | Breakdance |
| 2771 | pNNmBYuLuQw | Stick and Roll |
| 2772 | bV1lse83RFE | Monastery |
| 2773 | yb_4AwZxu_s | Kick Step / Kick Ball Change |
| 2774 | mWQmVIzx1Z4 | Kick Step / Kick Ball Change |
| 2775 | Wwxl4jjrXaM | Kick It |
| 2776 | VibLZnjqWl8 | Row Di Boat |
| 2777 | BSEfgjcaeyY | Waacking |
| 2778 | TO6dkjmFVmw | Waacking |
| 2779 | Iydy6QxY_Us | Quickstep |
| 2780 | PEbeznmqEzc | Time Step |
| 2781 | 4Yk1Aic2Rcg | Heels Choreography |
| 2782 | PvTkG-Xjc9U | Tango |
| 2783 | Lzw1vefdRFU | Flamenco |
| 2784 | N36XdPrzl5I | Flamenco |
| 2785 | 61d0zvVfnVA | Double Time Step |
| 2786 | wqLv9NcxsV8 | Triple Time Step |
| 2787 | 1ZrEMVEI5GA | Triple Time Step |
| 2788 | K5Naw5I1EOU | Flap Heel |
| 2789 | YUOvKPDgYkc | Flap Heel |
| 2790 | MBwGYQ2ntFQ | Shuffle |
| 2791 | yLmnLlqy6S8 | Kizomba Basic |
| 2792 | NwebtkTxXK4 | Kizomba Basic |
| 2793 | oPyinmWE6yg | Charleston Shuffle |
| 2794 | bBz0DE7liKY | Charleston Shuffle |
| 2795 | bH3Vyx213CU | Assemblé |
| 2796 | 6vTO9fzH1iY | Tshwala Bam |
| 2797 | c4URk9ZAFUA | Pas de Cheval |
| 2798 | PD0r-igSL_I | Pas de Cheval |
| 2799 | _eK-5UcPDNc | Adagio |
| 2800 | _eBsmXxRsjs | Relevés |
| 2801 | vOvdGS8EB78 | East Coast Swing |
| 2802 | JY4o6FiXgGQ | Reebok |
| 2803 | 001jsATjWXc | Reebok |
| 2804 | 6YekqRMaqpA | Swivels |
| 2806 | HZOx91jeRwA | Nuh Linga |
| 2807 | kBy6P0RQFZ8 | Fan Kick |
| 2808 | C7CSm3z8EVM | Bachata Turn |
| 2809 | 6AEWykpVG7s | Tango Promenade |
| 2810 | FNEzgiKtLxM | Rumba Walks |
| 2811 | Q7_wC6f0jUo | Airfreeze |
| 2812 | yONQJFdvE8Q | Jazz Walk |
| 2813 | dBd8Ixkx6nI | Catwalk |
| 2814 | FwrEM7ReTG0 | Catwalk |
| 2815 | MRm5Fuk5RCs | Kizomba Saida |
| 2816 | UrzqxbWPtQ0 | Kizomba Saida |
| 2817 | cp5C3RuDCX4 | Inside Turn |
| 2818 | L9uGT5Uzhtc | Foxtrot Feather Step |
| 2819 | VOOmw7QHlIo | Funky Chicken |
| 2820 | kIqbhgBvzHE | Headspin |
| 2821 | lYiFmbqBhFU | Stag Leap |
| 2822 | HbyrAloG0jM | Tuck Turn |
| 2823 | b1HmbMvEalo | The Wave |
| 2824 | 76aDXugOIWc | Tracing |
| 2825 | aE34B2kkojw | King Tut |
| 2826 | sE9mhiCpC90 | King Tut |
| 2827 | hHV19vI57is | Wing |
| 2828 | e6gNcRCWVRI | Wing |
| 2829 | wXXGMlHvz4k | Freestyle Tutting |
| 2830 | Z4urL7UOFEk | Rev Up |
| 2831 | UpipxvYrMEw | Pouncing Cat |
| 2832 | RyB1MAUZSHc | Pouncing Cat |
| 2833 | vq6iYMorQIs | West Coast Swing |
| 2834 | J6a-GASlZU8 | West Coast Swing |
| 2835 | 1uKHqfaT0qc | Bachata Dip |
| 2836 | R2mGBAg0fKo | Pullback |
| 2837 | qMgpKR2zlb4 | Pullback |
| 2838 | A4dpzKOcVaw | Foxtrot |
| 2839 | jvBq3mpO6FI | Foxtrot |
| 2840 | 2rTFOXOdI5M | Shuffle Spin |
| 2841 | VP3IkZdZcYo | Shuffle Spin |
| 2842 | 5anKa4gxA8E | Tango Corte |
| 2843 | pbgpAaLCpyE | Tap Flaps |
| 2844 | 1yXiUco7gHE | Bart Simpson |
| 2845 | KX-Nbtnsk1E | Bart Simpson |
| 2846 | JtqdBmlAYjE | Aunt Viv |
| 2847 | 4jsmQZvVM_A | ATL |
| 2848 | qIa_fJ3xdTM | ATL |
| 2849 | Oer-uyvMQwU | Bernie |
| 2850 | vQ3RaZYGf9U | Bernie |
| 2851 | KtWkAsC_gww | Aunt Jackie |
| 2852 | WtYSZawpSQI | Dougie |
| 2853 | C1RFlyo8PgE | Dougie |
| 2854 | mzdVlNIL8RA | Patty Duke |
| 2855 | cyhgxY5hC4A | Patty Duke |
| 2856 | lYpRasK4c9k | Running Man |
| 2857 | UO9Ehsdt2IE | Running Man |
| 2858 | K60wXXSJOsg | Walk It Out |
| 2859 | FMmNuvtcEJI | Walk It Out |
| 2860 | hVlAbEhWKMg | Smurf |
| 2861 | f69viIgqbGI | Smurf |
| 2862 | X51mNhYffJU | The Prep |
| 2863 | HfXnUK59CbE | Snake |
| 2864 | y9P_1bDYcms | Snake |
| 2865 | WNr6AecRhGs | Rooftop |
| 2866 | D_hpI0tMZac | Bankhead Bounce |
| 2867 | 7PVSCY0pXx8 | Bankhead Bounce |
| 2868 | xySRQVF238Q | Guess |
| 2869 | h8MYMCUQ12I | Upstairs Downstairs |
| 2870 | D3qMJ682dFs | Kriss Kross |
| 2871 | HMZMyBp4A48 | Robocop |
| 2872 | rcT96IGcoRg | Robocop |
| 2873 | WBH20ZwtB98 | Biz Markie |
| 2874 | B6x4nMLmhYo | Biz Markie |
| 2875 | 4_KeaIuJRKE | Shamrock |
| 2876 | dqwYft9POyE | Shamrock |
| 2877 | An-DAcHHY-A | Cat Daddy |
| 2878 | 28k-_RuHA6A | Cat Daddy |
| 2879 | tzQ5hSpP7Uw | Wu-Tang |
| 2880 | oi-YtT_5Rtk | Wu-Tang |
| 2881 | XzmhNJ4ASbg | Wop |
| 2882 | FGik7aPguIQ | Wop |
| 2883 | fMEBZ59AQLk | Reject |
| 2884 | FJ_b1-ICwWg | Reject |
| 2885 | 9oKTZzJGBoo | ALF |
| 2886 | GC9OhL4DtyY | ALF |
| 2887 | yC0FRW3rS2s | Stomp |
| 2888 | ZHTRgAxSMdE | James Brown |
| 2889 | fRxkDZinWgU | James Brown |
| 2890 | Z_QPYAv590o | Spongebob |
| 2891 | 4gevNT-yCUw | Spongebob |
| 2892 | S0vC0Yfet-w | Happy Feet |
| 2893 | Rig-YmEveDY | Happy Feet |
| 2894 | aW6M8hbM9Q4 | BK Bounce |
| 2895 | p_VEsg5wCVA | BK Bounce |
| 2896 | VLXJdwecjR8 | Party Machine |
| 2897 | 15gOxSa99pM | Party Machine |
| 2898 | I38SbcFj5Go | Skate |
| 2899 | 8TuimkcTqPk | Skate |
| 2900 | xU0CxKljZjg | Steve Martin |
| 2901 | xgc0jclC2_E | Steve Martin |
| 2902 | KB49yaDyiYs | Cabbage Patch |
| 2903 | EUuqLa1oqo8 | Cabbage Patch |
| 2904 | pua9UszdO24 | Roger Rabbit |
| 2905 | 35sk_G8Vf9o | Roger Rabbit |
| 2906 | rpmEoTVcmoo | Bad One |
| 2907 | QpEJuxbUSkM | Bad One |
| 2908 | 0siFHvLUN78 | Tendu |
| 2909 | 1GmHXsrwLZI | Heels Strut |
| 2910 | dw1kx4t4meQ | Heels Strut |
| 2911 | _eD-mvBnWmY | Heels Walk |
| 2913 | SyKh96-0Exg | Willie Bounce |
| 2914 | euDxDQXaAMY | Willie Bounce |
| 2915 | unszgGPxC0Y | Buffalo |
| 2917 | lL1hFX-39JQ | Paddle and Roll |
| 2918 | 5MVYGgMDi2s | Two Step |
| 2919 | lYVXtlaYz3U | Two Step |
| 2920 | dhHGdBBF7Xk | Bachata Side Step |
| 2921 | ET01cIzfX5U | Bachata Side Step |
| 2922 | vndgDgy3sTg | Shuffle Ball Change |
| 2923 | kem1lnkkUBI | Cramp Roll |
| 2924 | Kh66oOhFf00 | Booty Pop |
| 2925 | 5mWGYWrkU0U | Ronds de jambe en l'air |
| 2926 | GMDoiFkOpDQ | Ronds de jambe en l'air |
| 2927 | L9ROKA8Kli8 | Dutty Wine |
| 2928 | JUfHlJX7fiI | Sevillanas |
| 2929 | yhz0hbdWY_c | Dancehall Wine |
| 2930 | DReaQquh6Pc | Kicks |
| 2931 | GXB16s-cOhA | Forward Lock |
| 2932 | 7H4VAUxtZlw | Zapateado |
| 2933 | 7DfmZl0b_rI | Zapateado |
| 2934 | r3JEaOIPyOs | Bachata Sensual |
| 2935 | fy2dR60-q1M | Lindy Hopper |
| 2936 | 24E_Sc7t3kU | Braceo |
| 2937 | WG1N4Oeb5c0 | Connection |
| 2938 | UPZVAe8pKhI | House Jack |
| 2939 | MFGoGsJK61I | House Jack |
| 2940 | 5URklB34hzQ | Kizomba Virgula |
| 2941 | 7ArWg9p_ETU | Marcaje |
| 2942 | hXXKb-F13DM | Umlando |
| 2943 | G3YJ6N6vWEI | Vuelta |
| 2944 | JojKbR-Uj_0 | Vuelta |
| 2945 | suEAk-bWdek | Get Lite |
| 2946 | _9PtDBMyeX4 | Hat Trick |
| 2947 | evcFoOiCh80 | Shuffle Off to Buffalo |
| 2948 | bR9cjABHTE0 | Shuffle Off to Buffalo |
| 2949 | tB2Ws2uGrl8 | Heels Spin |
| 2950 | Dwf7VwxV81k | Maxie Ford |
| 2951 | mM5izBf_6XQ | Maxie Ford |
| 2952 | hqk9FQQEEt4 | Bogle |
| 2953 | HSOakCU3OTE | Bogle |
| 2954 | Quv4vNwPxE8 | Swirl |
| 2955 | HbXlmoT98O8 | Swirl |
| 2956 | xKhPA8Psp-s | The Chase |
| 2957 | Ul0n5HbRJfg | Chasse |
| 2958 | tO09Tlfhvy8 | Zenzele |
| 2959 | E0YjrQsDJF4 | Contemporary Floor Work |
| 2960 | o6NmMGrTfLI | Contemporary Floor Work |
| 2961 | atw-jvdx7SE | Variations |
| 2962 | iWHhZ2lQles | Variations |
| 2963 | JWLy4IKgd1M | Ballet |
| 2964 | xojoCkX6oh4 | Ballet |
| 2965 | Vw1IcgIx29Y | Tap Riff |
| 2966 | aj8kABtjaCU | Zekethe |
| 2967 | SVLIYL1U0EM | Sgija |
| 2968 | SgQjOuFQtlE | Sgija |
| 2969 | AxmH4GRkzJI | New Way Vogue |
| 2970 | QM6MNnNP71E | Go Down |
| 2971 | De-GWQu9Ah0 | Shoulder Roll |
| 2972 | k1ljcuOSafk | Chair Freeze |
| 2973 | fcRzxVtDtVk | Chair Freeze |
| 2974 | czFIBG14Sow | Baby Freeze |
| 2975 | KkLNgfTqCdk | Baby Freeze |
| 2976 | ozeVvsE7cK4 | Handstand |
| 2977 | emSmkYdGw0A | Coffee Grinder |
| 2978 | vjLAAvqxBeI | Swipe |
| 2979 | 9i9bO3DLdhU | Headstand |
| 2980 | CAWU4NThego | Headstand |
| 2981 | 8YzeFIHqpc0 | Coin |
| 2982 | B1nmNxOSQdA | Coin |
| 2983 | hBdeCxhHv1c | Turtle |
| 2984 | Wj6pQLTsnGE | Turtle |
| 2985 | D4ucOOlaKmQ | Knee Switches |
| 2986 | 13nOtAml9Xo | Knee Switches |
| 2987 | -5u9ch8RuBo | Roll Back up |
| 2988 | Z3fDVI8lAJg | Wrap |
| 2989 | 2bTw5djvoI4 | Jersey Club Footwork |
| 2990 | eYT48mu-TIc | The Moonwalk |
| 2991 | lZ0sB3vwEyA | Heel Toe |
| 2992 | Y-1sHRgy22Q | Electric Slide |
| 2993 | 4-2MHaNny8g | Country Two-Step |
| 2994 | jpIJMKjxkQ0 | Salsa |
| 2995 | 5TSldGfAQDw | Salsa |
| 2996 | jhr6hbbmNKE | Drop Dance |
| 2997 | Sz5rd22PCSI | Power Move |
| 2998 | 05OTNBqdrj4 | Stanky Leg |
| 2999 | AbyRyQDkFuY | Pink Venom |
| 3000 | urHnJF7wfRA | Zumba Basic Steps |
| 3001 | irptqdkJ1lU | Zumba Basic Steps |
| 3002 | LfrhHjY_Ngc | Running Man & Kick |
| 3003 | 6K9lX62G03g | Indian Step |
| 3004 | cEn-WOV-jr4 | T-Step Reverse |
| 3005 | LY-9zbGGK44 | The Robot |
| 3006 | hR0OMLEdTzI | The Robot |
| 3007 | iUReZ7EwNnM | Arabesque |
| 3008 | IVRmYtnoS-8 | Waist Whine |
| 3009 | qrx0TN3_JG8 | Shut Down |
| 3010 | Lct8sc8SncI | Shut Down |
| 3011 | 0jd1nuA61mc | The Body Roll |
| 3012 | yHlzN5hAweI | Helicopter |
| 3013 | 4mn8sX8om5k | Spongebob Shuffle |
| 3014 | oDD_UpxZSpg | Mnike |
| 3015 | YRTYCMz5UH8 | Antifragile (LE SSERAFIM) |
| 3016 | 2GMl6ipiaaU | Smart (LE SSERAFIM) |
| 3017 | jVuORtaBO_8 | Charleston (1920s) |
| 3018 | TSsCIEs17D8 | Roll Forward |
| 3019 | UtY7lzihaW4 | Soca Wine |
| 3020 | _h_7GkOVGpk | Love Dive (IVE) |
| 3021 | zcXeCHsQBVc | Harlem Shake |
| 3022 | 781JlPceBs0 | Jerk |
| 3023 | DtwXtRYijO4 | Elbows Up |
| 3024 | sHe1sL8RnEU | Humpty Hump Dance |
| 3025 | 1LmNt7iNkGg | Magnetic (ILLIT) |
| 3026 | op992EFqG24 | Zanku |
| 3027 | pjdka7Dznf0 | Tarantella |
| 3028 | S9bO4i9az2c | Quickstep |
| 3029 | KO4f4Wohkwk | Hype Boy (NewJeans) |
| 3030 | wFcn-ggzIbI | Hype Boy (NewJeans) |
| 3031 | 7WxJZumNbdM | Time Step |
| 3032 | rMsRzvei_AI | Samba |
| 3033 | GCHqyIINbTU | OMG (NewJeans) |
| 3034 | 2YmV4IzNXsk | OMG (NewJeans) |
| 3035 | EjaqRlmVMiQ | Promenade |
| 3036 | e-9YjI3dOw4 | Mambo |
| 3037 | c4l9w_BBW5s | Tango |
| 3038 | 6h1YJOD6vuA | Ditto (NewJeans) |
| 3039 | T8gd2j01Mlc | Double Time Step |
| 3040 | ogV2sdvX7eU | Stomps & Stamps |
| 3041 | Aw9VUnbQGfM | Flap |
| 3042 | zLewsx9rL_8 | Pancake Stretch |
| 3043 | EPlk8kYdfmc | The Shake |
| 3044 | VuQnlSQiXDE | Pony |
| 3045 | ufaUC31X8M0 | Salsa Setenta |
| 3046 | j-4B9ppChZk | Supernova (aespa) |
| 3047 | iV9dYLw5zqM | Hand Performance |
| 3048 | JE592gK9m5k | Battement |
| 3049 | DTbDIYVUjEg | Bacardi |
| 3050 | 57UlR_U7Wx4 | Bacardi |
| 3051 | F7JF4ZZvZ3Y | Rumba Walks |
| 3052 | FCF1DUq1kUg | Toprock |
| 3053 | amuqoK53QVU | Merengue |
| 3054 | daaHi0jtHlw | Merengue |
| 3055 | KDmSdmB2qxE | Armageddon (aespa) |
| 3056 | T33Vv4Y36ho | Running Man Shuffle |
| 3057 | QTjGwTwpINQ | Shim Sham |
| 3058 | EBd5cb4Cqfc | Charleston (Squat) |
| 3059 | xzDwGfZhicE | Gwara Gwara |
| 3060 | z-B6NKI3I50 | Gwara Gwara |
| 3061 | x702QQ7Tqbw | Foxtrot Feather Step |
| 3062 | BwafG-QvEFc | Funky Chicken |
| 3063 | ktM5iOrfvD4 | Baddie (IVE) |
| 3064 | y7Dqs4AsQbw | Legwork |
| 3065 | Y6BceJRrHm0 | American Rumba |
| 3066 | FbmdrV1_4uA | Wheel Pose |
| 3067 | dd14ykzktjg | Spicy (aespa) |
| 3068 | ytQqcxFCifw | Kitsch (IVE) |
| 3069 | a_7UfxXpar0 | Kitsch (IVE) |
| 3070 | rXVFbTFdXyo | Tour jeté |
| 3071 | dt3x4uHfQps | Balboa Basic |
| 3072 | 90MSPbQphHU | Rev Up |
| 3073 | PYtJcHmGDaU | Pique Turn |
| 3074 | E-owyCCXj90 | How Sweet (NewJeans) |
| 3075 | c5--e_88UvU | The Stroll |
| 3076 | LCsaM6cBAyE | Tap Flaps |
| 3077 | 3xuleOQN410 | Step-Touch, Step-Touch, Step-Touch, Step-Touch |
| 3078 | NvZyBpo-kbA | The Prep |
| 3079 | cT8F5B3fhN0 | Fila |
| 3080 | wbA227IJekw | Fila |
| 3081 | 61O0Qs_K13A | Gucci |
| 3082 | AIvZyJMcetQ | Bobby Brown |
| 3083 | u-GTlWhFzaA | Bobby Brown |
| 3084 | ty1Z-J6S4JI | Pepper Seed |
| 3085 | 52SzYPbvA0g | C Walk |
| 3086 | YzFinzH8iKA | C Walk |
| 3087 | GWh5QjU2ZqQ | Kid at Play |
| 3088 | 3KqXjMyfbXc | World of Dance |
| 3089 | PG_n5oeMcsc | Boom Boom Bass (RIIZE) |
| 3090 | 2emxzUScMOI | Boom Boom Bass (RIIZE) |
| 3091 | lVXmXdIh400 | Cumbia |
| 3092 | h6JvZa0UoiU | Shuffle Ball Change |
| 3093 | VoAEkNpS09o | Tap Scuff |
| 3094 | v_3EiFA37Zw | Sevillanas |
| 3095 | F38uYjJAFw8 | Knee Moves |
| 3096 | BFtV-WOiIwg | The Bounce |
| 3097 | gp9QoccmiTE | Braceo |
| 3098 | xOYbtIQ2tSA | Tango Boleo |
| 3099 | n4E5eggBwUg | Viennese Waltz |
| 3100 | tKPe3sn9P94 | Kupe |
| 3101 | E8p9Fpyv4ng | Spiral |
| 3102 | zjIA4rujYVE | Wiggle Wiggle |
| 3103 | aEn1uAsSNkc | Wiggle Wiggle |
| 3104 | iSzOMfpGOHE | Marcaje |
| 3105 | 5vK7Z2Odnc0 | Contrapposto |
| 3106 | QjcWXpvA5e8 | Cha-Cha |
| 3107 | Sb5wBvN0Rps | The Grid |
| 3108 | 5hyFg0DlJ5Y | Belly Dance Snake Arms |
| 3109 | 9eithURv7kU | Ndombolo |
| 3110 | zzD9kQlOoEU | Llamada |
| 3111 | hpWdKf-9Aow | Chasse |
| 3112 | LMilE769YY8 | Jive |
| 3113 | KGYQK-8WUPI | Jive |
| 3114 | HfQW79ob7Ac | Tap Riff |
| 3115 | 43UoZ0a4cIA | Shuffle + Step |
| 3116 | C_E_Ayp9beg | Hop + Shuffle + Step |
| 3117 | W6aHrwyUDhI | Wrist Rolls |
| 3118 | pFJuyhuqDZ8 | Handstand |
| 3119 | iCS90Hi2jlo | Swipe |
| 3120 | nQD87U4iqu8 | V Kick |
| 3121 | m_f5qz-ZBsY | Reebok Hop / Cabbage Patch |
| 3122 | Rn-Zv7l20Kw | Reebok Hop / Cabbage Patch |
| 3123 | 28hYUZMufDg | The Bop |
| 3124 | rGN2uWS2iKs | Dabke |
| 3125 | UoplBZlQLcY | Middle Splits |
| 3126 | XRzNVswzXrs | Creep |
| 3127 | mg73MbkQkeQ | Samba |
| 3128 | jrgqtpOOyeQ | Twerk Bounce |
| 3129 | 0WNLWmWApgU | Bachata Basic |
| 3130 | gGcM2tSvZTA | Kick Step |
| 3131 | krlwzuCQvM4 | Rocks |
| 3132 | eMsuNZnBQhU | International Cha Cha |
| 3133 | dX7Tz_VBfK0 | Jazz Step |
| 3134 | A-riNGT5i7Q | International Rumba |
| 3135 | GVSmPZ4ujbA | Kid at Play |
| 3136 | IIofDqJuU3s | Dutty Wine |
| 3137 | GOquywBjMEI | Bachata Sensual |
| 3138 | LcL29s6Ewic | Cha-Cha |
| 3139 | 0igOkwkUEck | Wacky Dip |
| 3140 | --TCcTfKEQU | Kalbeliya |
| 3141 | ao5OSpKMTk0 | Ladies' turn |
| 3142 | YGIIuOQ8blc | The Toe Tap |
| 3143 | Dc6B14K1SZ8 | Cutting Shapes |
| 3144 | fuULhuG64OY | Finger Tuts |
| 3145 | 7D582WY2Et4 | Tap Dance Basics |
| 3146 | XqxssIzcs2Y | Charleston Variation |
| 3147 | 1Pc1RQDkD6k | Petite allegro |
| 3148 | wiTFIQhMPHc | Petite allegro |
| 3149 | BdK_0P8b7Do | Heels Choreography |
| 3150 | _NOhX6xQPNA | Tap Steps in Place |
| 3151 | bNnCldG5Ug0 | Twerk Bounce |
| 3152 | IpuX2WRqzCM | Swag Walk |
| 3153 | zHL6QdpJnng | Inside Turn |
| 3154 | l38JQamI1Wk | Dip and Twirl |
| 3155 | K7CK-Fx4z-c | Summer Bounce |
| 3156 | qswJvNnln6s | Doing it with the count |
| 3157 | 8aQ8SoQl5EY | Doing it with the count |
| 3158 | GYdvRqmgvgw | Elbow Cartwheel |
| 3159 | Mny0ErAmXPY | Turtle Switch |
| 3160 | cOSoqYBqHUk | Criss Cross Variation |
| 3161 | x7VUGgYhX6Y | Shake Your Hips |
| 3162 | K1LV5A4zVEs | Box Step (Jazz Square) |
| 3163 | g2PnN1-oZso | Tek Weh Yuhself |
| 3164 | esioL52jCu8 | Double saut de basque |
| 3165 | iHnoKwWj0Ps | Running Man Variation |
| 3166 | 46jNruGWe1Y | Backward Hip Bump |
| 3167 | Wlfryxe_Wf4 | Backward Hip Bump |
| 3168 | F8S9YLFTd6M | The Monkey |
| 3169 | lmX-hHY2xiE | The Floss |
| 3170 | pDTvqS2GMVo | The Moonwalk |
| 3171 | n7-GVXWQ2c4 | Arm Wave |
| 3172 | P0NGelLb7UY | Windmill |
| 3173 | FIhJupg5Rqs | Cupid Shuffle |
| 3174 | rfYfkqoaJAg | Ke Star |
| 3175 | VnC26kZZEmc | Quick-Quick-Slow |
| 3176 | 4Vehe4A5ghU | Shaku Shaku |
| 3177 | DgqYEe7sIQw | Shoki |
| 3178 | cvhz6Hg0ZGE | Shoki |
| 3179 | Tsg1cQ9Do0U | Flicks |
| 3180 | v5MephovnTg | The Dab |
| 3181 | cmu28wRj0kM | Criss Cross Variation |
| 3183 | ZqeWI2sjHj4 | Charleston Variation |
| 3184 | R5TCfY9P18I | Waist Whine |
| 3185 | -gk31luZMnk | Back Flexibility |
| 3186 | iHB8ASjBcR8 | The Milly Rock |
| 3187 | nSUnyPKasm4 | The Milly Rock |
| 3188 | aFQKyOCiyZ0 | Bourrée |
| 3189 | OioMlDFowAY | Helicopter |
| 3190 | EPBFHgMjTeI | The Side-To-Side Rock Step |
| 3191 | Gbrc7FvtglY | Smart (LE SSERAFIM) |
| 3192 | -WaqcwsLhoY | Cow Tail |
| 3193 | QM_A_8bpvfE | Roll Forward |
| 3194 | oI8p5tG--ik | Carlton |
| 3195 | P7WzqoTTwoI | Haka |
| 3196 | e4bdYh0J1gY | Haka |
| 3197 | 83-wDuLGIyI | Harlem Shake |
| 3198 | kv5gS3ZF0rM | Jerk |
| 3199 | wZLuy4hmCQY | Stop Bus |
| 3200 | zFMFeDXpXKQ | Janet |
| 3201 | fH49ZqUg4fU | Monastery |
| 3202 | 8CJjnal9Cwo | Creep |
| 3203 | uuLAeNjtKgc | Elbows Up |
| 3204 | zWSp-tmnfqg | Kick It |
| 3205 | FjqUp809uzU | Locking |
| 3206 | bwMEd3RWn7U | Locking |
| 3207 | eA7Den342Ag | Magnetic (ILLIT) |
| 3208 | 6Wm44LrarYI | Waltz |
| 3209 | SFZnF86v0Lg | Waltz |
| 3210 | uFuOz0-ZDq8 | Zanku |
| 3211 | gFH4zpAytc4 | Oversplits |
| 3212 | lUum9V45lOU | Oversplits |
| 3213 | 4JcLQG6-FN0 | Mambo |
| 3214 | 9aK9Um7wuJI | Drip (BABYMONSTER) |
| 3215 | UeQASzFV598 | Tecktonik |
| 3216 | kV3APKxFre8 | Ditto (NewJeans) |
| 3217 | ADo15C_B_Zg | Chest Pop |
| 3218 | bJOy9o6EHb8 | Cross-Body Lead |
| 3219 | KR9e32K5CpI | Argentine Tango Gancho |
| 3220 | a-n5QLFle9s | Butterfly |
| 3221 | YApAqF1ySzw | Waltz Natural Turn |
| 3222 | t4eMCrGk6Cw | Promenade Position |
| 3223 | a0snfuqCSCw | The Shake |
| 3224 | PtOiV3aexw0 | Pliés |
| 3225 | 13QS3Suyftg | Frappé |
| 3226 | eladyb2pLt4 | Grapevine |
| 3227 | kEz0lWNWr7k | Irish Jig |
| 3228 | TKcxJ8v_nh4 | Salsa Setenta |
| 3229 | c9c2I7V-2pI | Salsa Enchufla |
| 3230 | um13Amq1NqI | Tango Forward Step |
| 3231 | YHRi8E8Cl10 | Cobra Stretch |
| 3232 | xYi_fenSRaI | Supernova (aespa) |
| 3233 | z6Sz8awZ_-4 | Cuban Motion |
| 3234 | _oRVi2kgvCc | Whiplash (aespa) |
| 3235 | JAcTGpmYQlA | Kathak Spins |
| 3236 | -V9r_l5I0lU | Tango Backward Walk |
| 3237 | mBPu0mNaOjY | Fan Kick |
| 3238 | J2OozqMZC1Y | Tango Promenade |
| 3239 | srMe97XxOk0 | Samba Whisk |
| 3240 | -6RtVojVJy8 | Samba Whisk |
| 3241 | XUcAuYd7VU0 | Bridge Pose |
| 3242 | eqacaKp04_0 | Armageddon (aespa) |
| 3243 | siCoZxZVd3M | Swag Walk |
| 3244 | yfhOqJ-onmI | The Ska |
| 3245 | 1rO6V8oZ1Us | Sticky (KISS OF LIFE) |
| 3246 | 6nU5Jtv8_SI | Airchair |
| 3247 | c7ZnuKI6tuk | Airchair |
| 3248 | TLGZTNX4H-M | Apple Jack |
| 3249 | p0Ec_F_Yr00 | Crazy Legs |
| 3250 | eg2sXekp7AE | Charleston (Squat) |
| 3251 | f1yy2W7zNWA | Itches |
| 3252 | xlAhGn7sxY4 | Sailor Kicks |
| 3253 | ij-E_xPhCnU | Shorty George |
| 3254 | C4Mk5S1ZQwI | Pecks |
| 3255 | ACWyrwTNFYE | Frog Stretch |
| 3256 | bWLtr9c89R8 | Jive Kicks |
| 3257 | Kr94XCEz8U0 | Jive Kicks |
| 3258 | QpK39prCgFg | Headspin |
| 3259 | y7lUPdlpUr8 | Baddie (IVE) |
| 3260 | tecQ1eSb2es | Legwork |
| 3261 | 5zj5BcNEgRU | American Rumba |
| 3262 | DnxPbXTCTgY | Shoulder Check |
| 3263 | EYhXaee7aVU | Tilt |
| 3264 | JcmXmwRv6bs | Salsa Shines |
| 3265 | wf_fQpq0VF0 | Balboa Basic |
| 3266 | 26RRgCvrwII | International Cha Cha |
| 3267 | -Co4FmcKE7Y | Lizard Pose |
| 3268 | vaBb19ccClg | Buga |
| 3269 | J64tDhXL4Wo | Tango Sacada |
| 3270 | QQPXdGerl1A | Samba Voltas |
| 3271 | qg8PGH3mvoc | Samba Voltas |
| 3272 | FSgC1J0KiRI | Up Chest Pop |
| 3273 | uZ4ljqYPwsM | Pique Turn |
| 3274 | iI78Izgx98w | Quickstep Lock Step |
| 3275 | fy6415tYeNM | How Sweet (NewJeans) |
| 3276 | AK58pZgOHqE | Pivot Turn |
| 3277 | bDqOkg8hxXo | Pivot Turn |
| 3278 | bvTnt0CTRHA | Step-Touch, Step-Touch, Step-Touch, Step-Touch |
| 3279 | K_lHfkXKOjQ | Aunt Jackie |
| 3280 | 9ylIA8_AC-A | Camel Walk |
| 3281 | BXh69g3Yip8 | Camel Walk |
| 3283 | ZiUbjFW-aOw | Walk Out |
| 3284 | ZRMgyldxOrg | Fly Girls |
| 3285 | sv5Dce-tKWI | Upstairs Downstairs |
| 3286 | 5FRrAOcKOiY | Popcorn |
| 3288 | 6VeNnR9Z19A | Cameo |
| 3289 | shHcZUsnW5o | Cameo |
| 3290 | Z_hcrW7z3SA | Janet Jackson |
| 3291 | uAm_D70TbIA | Outlaw |
| 3292 | rY49XUJpebQ | Soso |
| 3293 | Pdu6Lz8GDdk | Wrist Rolls |
| 3294 | zVi2p5aXsEk | Cumbia |
| 3295 | yNR0tWEDgUg | Cramp Roll |
| 3296 | fYKphVMXzek | Whichaway |
| 3297 | pz9oY-DK8SU | Belly Dance Undulation |
| 3298 | VJwALeHEsA0 | Bhenga |
| 3299 | xgtRHxV8E2E | Bhenga |
| 3300 | JPL0boXrs2E | Half Break |
| 3301 | 1sYSaE6NN8A | Half Break |
| 3302 | thaPVDMvGVw | Forward Lock |
| 3303 | 4I8L8gU9MyY | Sharp Bounce |
| 3304 | gxpmRW4ZlwE | Lock Turn |
| 3305 | owTp4js7nA8 | Tango Boleo |
| 3306 | dwXjOHpuH3o | Pas de Bourree |
| 3307 | JWsg0t-DCvI | Spiral |
| 3308 | LC1ggHpSLgI | The Knee Slide |
| 3309 | WMXSO-KGxCw | Azonto |
| 3310 | Tow7SlL-tIY | Belly Dance Shimmy |
| 3311 | A0gA0x6rKWM | Belly Dance Shimmy |
| 3312 | gd8UZV2QBqE | Krump Chest Pop |
| 3313 | GHRg4qqz35s | Krump Chest Pop |
| 3314 | EehBKmz-29g | Collegiate Shag |
| 3315 | uZMDNPvvL6k | Umlando |
| 3316 | bmBkqS0Wwyw | Hat Trick |
| 3317 | MoIYIsiGACA | Fixed Points |
| 3318 | PS7n8RSeC0A | Waltz Rise and Fall |
| 3319 | DHwves0WS0c | KB Bounce |
| 3320 | eSrJBmqInjw | KB Bounce |
| 3321 | qR2-GpJmDJk | The Chase |
| 3322 | nqXAM1ceyQE | Ololufe |
| 3323 | k6Kl-BbNzzU | Ronds de jambe |
| 3324 | adZLYwnRALg | Ronds de jambe |
| 3325 | tMFzDJaMVbg | Crumbling |
| 3326 | n0YlSYhe82I | Belly Dance Maya |
| 3327 | 3VOdrIlOPQE | Zenzele |
| 3328 | nAeU-4QDl1I | Cossack Squat |
| 3329 | EsjqKKbv85Y | Opposites |
| 3330 | _gwshF-cP74 | The Bump |
| 3331 | cOq5nyrRu0c | Camel Pose |
| 3332 | YsuSuK2Mguw | Switch Leap |
| 3333 | qJjUqweq1Tk | Wrist Rolls |
| 3334 | yDB1x-vrLKc | Go Down |
| 3335 | mds08npQLmE | Shoulder Roll |
| 3336 | GDQA0SRcBAo | Six Step |
| 3337 | U6PfjTMNN-k | V Kick |
| 3338 | k84JlXAbrj0 | Stomach |
| 3339 | CFXXYGj1-4k | Donkey |
| 3340 | yY_NHsSC_K0 | Roll Back up |
| 3341 | OOnuYxcULNo | Ballroom Categories |
| 3342 | kS_LFFQq7mo | Stomps |
| 3343 | lxj0NtGAZsM | Flare |
| 3344 | cpImjWHoc8U | Flare |
| 3345 | 22CZz7aaOwU | Step Touches |
| 3346 | LysYNQeLxvA | Pa' Lante |
| 3347 | V-K8YbTh2Xk | Tutting |
| 3348 | 05A64gu2EDc | Heel Toe |
| 3349 | tmUn7Li3Gpg | Stanky Leg |
| 3350 | j1uNgYoil08 | Slide Step |
| 3351 | KV2G9hNSTEw | Raise the Roof |
| 3352 | pP4_ZW2FO8Y | Humpty Hump Dance |
| 3353 | xbZdBrsZVTs | Swing Flips & Lifts |
| 3354 | h-t_6V-f7E8 | Tarantella |
| 3355 | t6Gu_vBu6_s | Promenade |
| 3356 | 3A7KnYmNCxE | Waacking Arm Drills |
| 3357 | m7rXs6tI8lw | Boogie Woogie |
| 3358 | La5gR3_sui8 | Assemblé |
| 3359 | jx9vKElNUj4 | East Coast Swing |
| 3360 | ZH3a6VWBekE | Bachata Basic |
| 3361 | qL6BYBZhtDI | Cuban Motion |
| 3362 | dt2zXR9QZEQ | Jitterbug |
| 3363 | rVx2uc2MOBY | Bachata Footwork |
| 3364 | HsaoE9iW_GM | Reggaeton Hips |
| 3365 | uFOVnOorxy0 | Boogie Forward |
| 3366 | XH_jbGGpq4w | Fall off the Log |
| 3367 | LuejuzpIkhk | Jig Walks |
| 3368 | jDZkd06oJg0 | Sailor Kicks |
| 3369 | fHA2KdLjO08 | Scissor Kicks |
| 3370 | oH9INH4s_7U | Suzie Q |
| 3371 | Ypl-FF8LDWw | Shorty George |
| 3372 | BlLd9vb9Luo | Rocks |
| 3373 | J0yKHTJniSc | Throw Out |
| 3374 | rkih9_xm158 | Skip To Ma Lou |
| 3375 | 5WE6QZsD8Ig | Basic Twerk |
| 3376 | C_K32frMphQ | Shoulder Check |
| 3377 | c4qGx3_Kfsw | Wuk Up |
| 3378 | gvbnFoew53A | Sirtaki |
| 3379 | 1eMv24fJg_0 | Reggaeton Basic |
| 3380 | B-8kxNao4aw | Jazz Step |
| 3381 | Ob1brsunN28 | En dehors |
| 3382 | 525MYwfMJnY | Duckwalk |
| 3383 | FfO-3Ieo9fo | Windows |
| 3384 | 5k5PtXAjcP8 | Rooftop |
| 3385 | c5MLf3bUufM | Guess |
| 3386 | G1jgib3fcDY | Walk Out |
| 3387 | E64TottlR9o | Gucci |
| 3388 | 6co2PFKwNik | Popcorn |
| 3389 | uY6KV_yDGIE | Wreckin Shop |
| 3390 | vMqLt2lU6tE | The Basic Rock Step |
| 3391 | C-Lt9pDxLqg | Tendu |
| 3392 | 4YNjTNOdvWk | The Breakaway |
| 3393 | ppUGYufAXyE | Échappé |
| 3394 | uJYpNq6XffE | Footwork |
| 3395 | poPIVdmdtyU | Footwork |
| 3396 | qcsR4CnnJPk | The Bounce |
| 3397 | wOnotUu6Yug | Dancer's Flexibility Routine |
| 3398 | Tpc9Bu_snb4 | Floreo |
| 3399 | ipXdcpARL0o | Floreo |
| 3400 | aYXqsUY3qMU | Connection |
| 3401 | 9lvMT3bMkqA | Propeller |
| 3402 | zKi7brRSFjg | Propeller |
| 3403 | 4tKghyT1HYY | Viennese Waltz |
| 3404 | kdUS6reIsjw | Kizomba Virgula |
| 3405 | TMG5OPS97B0 | Running Man Variation |
| 3406 | jO1Zh90U2AU | Gas |
| 3407 | tMscWU4wj30 | Vrrr |
| 3408 | ytVGTTIwn7Y | Soca Bumper |
| 3409 | L6_5K5dgUnU | Stomach |
| 3410 | 30lGUtZvhs4 | Charleston & Running Man |
| 3411 | 2hqskX0w9eo | Jazz Funk Basics |
| 3412 | Rm3wJSDlzW4 | Under Arm Turn |
| 3413 | 1ZP4rd_oHmw | Bounce | One Leg |
| 3414 | LBDMSBCqEMM | The Toe Tap |
| 3415 | 6rOBSgAeTxg | Dance Floor Bump |
| 3416 | _ssCyvxPomU | Fan Motion |
| 3417 | Vfagn9w91S0 | Dramatic Dip |
| 3418 | FhMaCxy990Q | Tap Dance Basics |
| 3419 | -jWIHyHGevE | Charleston & Cowtail |
| 3420 | BEG7xOYhDSQ | Old School Hip Hop Steps |
| 3421 | NFubPbbOF3g | Old School Hip Hop Steps |
| 3422 | c_NlYvL96y0 | The Leg Plie |
| 3423 | vT8OmUxHb1M | What Vogue Is |
| 3424 | lVBhpDj6yC8 | Tutting Musicality |
| 3425 | O6dtOmpjLOk | Relevé on 1 Leg |
| 3426 | XSxOM67QrVk | Tap Steps with a Shimmy |
| 3427 | bcNJeHthx5A | Stick and Roll |
| 3428 | 0GuzeDzpYwo | Roller Skate |
| 3429 | s_yLvf7fg-E | Gucci / Reebok |
| 3430 | DC0FheU410E | Heel Toe (Walk Out) |
| 3431 | XMSFJhXFkSA | Jarabe Tapatio |
| 3432 | 7wmmBLi1EyI | Shuffle and Flap |
| 3433 | lQdO3sAvmUY | Bourrée Turns |
| 3434 | CqQYe98PYy0 | Basic Step (Forward Walk) |
| 3435 | 9tlnBH7SecI | Knee Up | Standard |
| 3436 | znOrKL_UMS0 | Hustle Basics |
| 3437 | PpOd-0a66Ho | Skip To Ma Lou |
| 3438 | jdFJwrCxpKM | Heels Floorwork |
| 3439 | 6t0HG5r71tE | Genna Bounce |
| 3440 | WNLMG_rKBu0 | Twist | Freeze |
| 3441 | amnxcZQAflY | Twist | Freeze |
| 3442 | AKX7yrNnjP8 | Grand Jete |
| 3443 | rduXt1QLcUk | Grand Jete |
| 3444 | FdTl4cf8FSg | Freestyle Tutting |
| 3445 | g68q44Wh7vc | Tutting Stretches |
| 3446 | EIbwLmk8Sjc | Bachata Dip |
| 3447 | DtzW240THG8 | Vogue Musicality |
| 3448 | 5_NDaKgLMoI | Kriss Kross |
| 3449 | mOwC2FsTdts | Funky Watergate |
| 3450 | Osf-_YHdNp4 | Wrist Rolls |
| 3451 | Io4E--B4QSc | Bounce Back |
| 3452 | 3sqs9TmQ6QY | Bounce Back |
| 3453 | Ota4RXK68oU | Slide Step to the Side |
| 3454 | zl-Zif2qNcU | Hard Style |
| 3455 | s1gwOSDTtpw | Tutting Transitions |
| 3456 | Rrw5zztpgIg | Waacking Gestures |
| 3457 | on3mNgt5YcI | Waacking Gestures |
| 3458 | c4PJ3_Ndbxg | Soca Wave |
| 3459 | K_iCdbQ3TMg | Box Tuts |
| 3460 | 3fZEP6AMuEw | The Magic Box |
| 3461 | Laj2ezl8QHU | Floor Tuts |
| 3462 | 0BnwUAPb6WU | Knee Slide Up |
| 3463 | YjrxO5O9xCw | Knee Slide Up |
| 3464 | vcPM87lwPRw | Turtle Switch |
| 3465 | Tpox9kQHfn4 | Frog Pose |
| 3466 | bwi96uZr3zg | Leg Thead |
| 3467 | Ix3xPF10SlI | Leg Thead |
| 3468 | ZECEscXYxJI | Ladies' turn |
| 3469 | _EdSr-b98t8 | Running Man Heel |
| 3470 | vo7rk2DAGc8 | Running Man & Kick |
| 3471 | 2Tgm0sKqGDQ | Drop Top Rock |
| 3472 | 2aMSFZ09dpA | Vogue Fem Dramatics |
| 3473 | H5bvZxaxj4w | Charleston (Kansas City) |
| 3474 | Gr_bIZzAUfc | Tek Weh Yuhself |
| 3475 | JFknmbNI94Y | Double tour en l'air |
| 3476 | pZvjCgA8vlY | Forward Hip Bump |
| 3477 | zano6bPuRVY | The Floss |
| 3478 | -ae40njbSZo | Shaku Shaku |
| 3479 | R1QIL8hC110 | The Dab |
| 3480 | FZSUjYJNFC0 | Heel Toe Snake |
| 3481 | wtfAHmv0v_w | Bharatanatyam Adavu |
| 3482 | l5uDjKhV8qg | Mnike |
| 3483 | n7K1BtnIg2E | Love Dive (IVE) |
| 3484 | x5GRGpAU9aI | Carlton |
| 3485 | s8HfMFdTkz0 | Janet |
| 3486 | fm460TlLqFk | Wobble |
| 3487 | sgMb4N7uo-I | Pilolo |
| 3488 | BRt04KAMUlc | Dandiya Raas |
| 3489 | MUV0KzwTiOI | Vosho |
| 3490 | Q6tbIbIP8pc | Vosho |
| 3491 | eNiprwqHqZM | Cross-Body Lead |
| 3492 | drBBGkFRpmE | Light Jig Step |
| 3493 | VMwJzkuCFI4 | Argentine Tango Gancho |
| 3494 | gGZsMWMIfaU | Grapevine |
| 3495 | kDLWPpb_eRA | Glissade |
| 3496 | 6CmQMM43gG4 | Ball Change |
| 3497 | G86Z19iGb1c | Nuh Linga |
| 3498 | KMtbDfxInJM | The Ska |
| 3499 | IQsYdJJVHLY | Sticky (KISS OF LIFE) |
| 3500 | VYIv-ZYH_hU | Jig Walks |
| 3501 | tnXs2eLT1Uc | Black Bottom |
| 3502 | NB2iUIJckUg | Scarecrow |
| 3503 | xfHquzcWcTw | Scarecrow |
| 3504 | XaGTVFWS9qY | Stag Leap |
| 3505 | dVWnXappl7U | Tracing |
| 3506 | ZIuxsJmN_CQ | Pigeon Pose |
| 3507 | -1vg6fIqFqk | Hula Basics |
| 3508 | 0UDxiThjwG8 | Twist | Heel Twist |
| 3509 | gnB8pcKXPJU | Pon Di River |
| 3510 | aRPIwCCv1s8 | Paso Doble |
| 3511 | oWHP8NLsPT4 | Isolation Points |
| 3512 | IIcSJCciueU | ATL Stomp |
| 3513 | 2fzoH9xKU1k | Outlaw |
| 3514 | O03hOBGxrms | Calf Stretch |
| 3515 | ZwF1VZUlHHM | Belly Dance Undulation |
| 3516 | 7CaZadpWp9c | Knee Moves |
| 3517 | _XgSppyBiJg | Lock Turn |
| 3518 | 6Ri9z0VY-bM | Pas de Bourree |
| 3519 | -DLo4Mh-wQ4 | Tilt Jump |
| 3520 | x61ybZ_vb48 | Barrel Roll |
| 3521 | qXQe4FeDkmw | Bust It Baby |
| 3522 | Y_VCI3CO7Pg | Diamond Step |
| 3523 | 3q5-ajFZ_H4 | Scherzo |
| 3524 | _DoY5lC0tpY | Fixed Points |
| 3525 | PC4JhiJiINU | Kuduro |
| 3526 | xVbartn9vWQ | Sekem |
| 3527 | v9bE7hExDkU | Capoeira Ginga |
| 3528 | flksktVStRo | Belly Dance Hip Drop |
| 3529 | CEhykbxRV6k | Rueda de Casino |
| 3530 | pky2TKHtVGo | Switch Leap |
| 3531 | rrdf9mJfijA | Meneo |
| 3532 | GVdNBdrqal0 | Coffee Grinder |
| 3533 | 5jQaTmMpipg | Groove Walk |
| 3534 | C0_MtN0QZ9A | Stomps |
| 3535 | RJ6PhW6Ni8M | Total Body Stretch |
| 3536 | lJUIDBBqJOE | Rest Day Stretch |
| 3537 | vHkrIH2d6Jk | Hop + Shuffle + Step + Shuffle + Ball Change |
| 3538 | 6mc4uGJnmBg | El Puno to Cross-Body Lead |
| 3539 | SdltgVDEPmM | Front Splits |
| 3540 | 7BX_uWPdF6k | Front Splits |
| 3541 | fGxiZxuOafg | La Gozadera |
| 3542 | uN1Rp4Fa470 | La Gozadera |
| 3543 | Ksa1piqXz7E | The Bop |
| 3544 | gQVxE0NF8xc | Finger Tuts |
| 3545 | YlKz2_v6dyM | Heel Toe Tap |
| 3546 | 4TMatjKn4Eo | Morning Mobility |
| 3547 | 4xU1f7HpdVk | Nae Nae |
| 3548 | E5R0aov2M28 | Nae Nae |
| 3549 | FgZobANrbfU | Cupid Shuffle |
| 3550 | tXpGPlbYaWg | Electric Slide |
| 3551 | sOa1cFM5VTE | Boot Scootin' Boogie |
| 3552 | RFMi3v0TXP8 | Pink Venom |
| 3553 | NQSKzsZlBpA | Forward Shuffle |
| 3554 | PGIkM6WYk0o | Dance Like Me |
| 3555 | shNGEI3r2no | Calm Down |
| 3556 | cwh4cAE1y4Q | Calm Down |
| 3557 | HQQXY-LMM4M | Garba |
| 3558 | 66NYMTpR9YU | Bharatanatyam Adavu |
| 3559 | Zal7oQX9v3E | Super Shy (NewJeans) |
| 3560 | KPQUJq6ZvUw | Super Shy (NewJeans) |
| 3561 | sWkSapfXpUA | Fouetté |
| 3562 | 8x43gsnkBH8 | Antifragile (LE SSERAFIM) |
| 3563 | NFJKVOJdMR4 | Middle Splits |
| 3564 | SnU50WhCXPA | Sous Sous |
| 3565 | uaQyf7dbAMM | Spine Mobility |
| 3566 | _Ce4e-FVwxk | Roller Skate |
| 3567 | 7zpZYR5qqrM | Raise the Roof |
| 3568 | rFdeskwbhAM | Wobble |
| 3569 | MvbYzMbNuLo | Popping |
| 3570 | cxhqqpVk65Q | Drip (BABYMONSTER) |
| 3571 | VMxX_-3ElWU | Milkshake |
| 3572 | 2E4n1A9hn8A | Resistance Band Stretch |
| 3573 | abqZwzk5LSw | Resistance Band Stretch |
| 3574 | sI651MBAZOQ | Stomps & Stamps |
| 3575 | 6LdKRN-9YC0 | Ball & Heel |
| 3576 | j5I_Ke4oB9w | Triple Step |
| 3577 | zLCHKQVl10g | Pancake Stretch |
| 3578 | EcprYWxRYto | Adagio |
| 3579 | syw-BDby9Eo | The Get Down |
| 3580 | y1iSjekaeKM | The Get Down |
| 3581 | kckR6wf5xe8 | Tinikling |
| 3582 | yKwrxAjfDMc | Pony |
| 3583 | MPyvBYaCoLc | Whiplash (aespa) |
| 3584 | mlhy1oisDkM | Swivels |
| 3585 | UPFdtVUWFDI | Heels Chair Dance |
| 3586 | Z8Z6cWgqOq4 | Charleston |
| 3587 | nv6IUXIHTY8 | Tango Walks |
| 3588 | bjfM4Wrj9UI | Shim Sham |
| 3589 | 268jUcVRdoY | Shim Sham |
| 3590 | IKcp8ibER-s | Reggaeton Basic Steps |
| 3591 | mSed19WZnM8 | Kick Step |
| 3592 | -xhn6A7XY8k | Shim Sham |
| 3593 | 3w4QPn58wBU | Apple Jack |
| 3594 | GH79MhBHN5s | Black Bottom |
| 3595 | c-ma5N9NP8k | Pecks |
| 3596 | 1ijkYKoig1o | Boogie Step |
| 3597 | qMtDTfo2W8Y | Outside Turn |
| 3598 | 1Jbsz-LjgQ8 | Outside Turn |
| 3599 | o4Ad8Srkaek | The Swim |
| 3600 | LUgO0p0Cfu8 | The Swim |
| 3601 | E-WD7tVdQD8 | The Wave |
| 3602 | 0_zPqA65Nok | Pigeon Pose |
| 3603 | C-2zpYsjyv4 | Heels Floorwork |
| 3604 | APgPvYEsnVM | Spicy (aespa) |
| 3605 | XJf8JhpB27s | Genna Bounce |
| 3606 | GHb1xKvO3NY | Hamstring Stretch |
| 3607 | okGREizzjlY | Hamstring Stretch |
| 3608 | DLuOCZOYJe4 | Weave Step |
| 3609 | ecvNkwW8Edo | En dehors |
| 3610 | GNXJGt1aSkY | Buga |
| 3611 | FDApOapONrk | The Chicken |
| 3612 | UrGLNtZ0rEg | The Stroll |
| 3613 | l22GgsIfbao | Aunt Viv |
| 3614 | kOzNUbn9pWM | TLC |
| 3615 | F8Zqatf4l4w | Fly Girls |
| 3616 | 5bXa9PCAkLA | Wreckin Shop |
| 3617 | 4sXCTnk0yfs | World of Dance |
| 3618 | pPlFSqXnbls | Dynamic Warm-Up |
| 3619 | 3qyWpJ34dWw | Dynamic Warm-Up |
| 3620 | 3qMWWUFyppM | The Breakaway |
| 3621 | 5Qs_mV6_rek | Soso |
| 3622 | 7QdZImJluTc | Rush |
| 3623 | 8IVJhvyszFU | Rush |
| 3624 | jqhilXHFilE | En Dedans |
| 3625 | QPjIbr_sSCk | Shoulder Mobility |
| 3626 | W_TPoReLN88 | Old Way Vogue |
| 3627 | SpMoiUgcVwY | Old Way Vogue |
| 3628 | AnJPagyVEaE | Spiral |
| 3629 | Iszy5SVoe0s | Pop, Dip and Spin |
| 3630 | dRQ-RsAXdEM | Collegiate Shag |
| 3631 | 4Rh4oXw8820 | The Grid |
| 3632 | mXaOxEyHb7o | Soca Bumper |
| 3633 | wz1GbxKLkKg | Hip CARs |
| 3634 | lEEqvS55oMI | Hop + Shuffle + Step |
| 3635 | rSjX4xtY_HM | Zekethe |
| 3636 | ujBRKhRkjJ0 | Meneo |
| 3637 | 06V1nDqWZT0 | New Way Vogue |
| 3638 | aBrItMOLnHE | Realness |
| 3639 | Mny_IXXB2dc | Wrap |
| 3640 | Ef6LwAaB3_E | Daily Stretch Routine |
| 3641 | RePhCmqbTjA | Skating |
| 3642 | 4BRd2E8vBic | Drop Top Rock |
| 3643 | FI43xuHcLZo | Jazz Funk Basics |
| 3644 | 6J2CWMv_P9Y | Heels Knee Spin |
| 3645 | H0QhEf3FJrU | Heels Knee Spin |
| 3646 | NokIEEBBIgY | Under Arm Turn |
| 3647 | -NvvAkCqhQk | Bounce | One Leg |
| 3648 | bjj1ppvW360 | Twist | Toe Twist - Knee Up |
| 3649 | zt-8RPJO6TY | Chassé en arrière (Backward Chassé) |
| 3650 | Z77mTioFI9g | Afro House Footwork |
| 3651 | RQuniEFCoDc | The Cha Cha Slide |
| 3652 | v9KaceAVXPU | The Head Banger |
| 3653 | 9e4So7PeUAA | Hip Openers |
| 3654 | TgTw1-PZkH4 | Hip Openers |
| 3655 | x5qqhY7jkEs | Diagonal Running Man Stepback |
| 3657 | QOPGzX_6cxg | Queencard (G-IDLE) |
| 3658 | nOhY6NOehVE | Queencard (G-IDLE) |
| 3659 | WIBXfPU27yQ | Back Flexibility |
| 3660 | A9mNCJduS4I | Spongebob Shuffle |
| 3661 | IzV0HsC3oLQ | Tutting Musicality |
| 3662 | BU4b880WCdU | Coupé & Tendu |
| 3663 | jVShf4xrk94 | Scotch Shimmy |
| 3664 | 8dfiPuzlWeo | Lyrical Dance Basics |
| 3665 | nJ0maICKKEI | Bollywood Basics |
| 3666 | UWGfWHZ4S_Y | Tshwala Bam |
| 3667 | TLhNKcA1i4c | Irish Jig |
| 3668 | CKs27D79gZg | Jazz Pirouette |
| 3669 | FRJxLhmPSMs | Hand Performance |
| 3670 | wJgFMJHT7Zw | Floor Roll |
| 3671 | UkBHbJnWsyk | Bridge Pose |
| 3672 | MllU96YGvRU | Single Time vs. Jive vs ECS |
| 3673 | vTjGiacdAUI | Frog Stretch |
| 3674 | 1qO10aSsWSU | Hula Basics |
| 3675 | 0pHYOqVKOE4 | Twist | Separate |
| 3676 | MZpPVPHeDNE | Heel Clicks |
| 3677 | -fqJx0KfRl8 | Pivot Turn with Arm Movement |
| 3678 | dWu1SZQGJlE | Backward Whip |
| 3679 | gly72B8H8AI | Tutting Stretches |
| 3680 | ts0qALn6xPE | International Rumba |
| 3681 | AFFkAWXiPAA | Chest Slide |
| 3682 | 8t4F3SX7G78 | Chest Slide |
| 3683 | uRrXqX6FdL4 | Booty Pop |
| 3684 | o6EjZJsnEVg | Freeze Frame |
| 3685 | N_SNEf8jv90 | Leg Circles |
| 3686 | GWYW_dkvUgE | Leg Circles |
| 3687 | olAJNIBebCU | Dip and Twirl |
| 3688 | XYtrst_OyV0 | Tour en l'air |
| 3689 | U9yKEnewTas | Lindy Hopper |
| 3690 | EGlU79WJ6Dg | Contemporary Leap |
| 3691 | wyovUdEdp2M | Heel Twerk |
| 3692 | yg_B90GFE8w | Barrel Roll |
| 3693 | cQ5HBOG7cnY | Get Lite |
| 3694 | h2cnhqNV2Qo | Tutting Transitions |
| 3695 | RwvmgyT8P-E | Finger Stacking |
| 3696 | o7amSLrreqQ | Toe Wop |
| 3697 | b8PIiVkFO7o | The Heel-Toe Tap Combo |
| 3698 | JSQcDcUM4NE | Gentleman's turn |
| 3699 | GJ_Obpu3lX8 | Running Man & Stepback |
| 3700 | P392Tafn2tc | Happy Feet Combo |
| 3701 | VSH50EqHhsc | Lock It Down (Variation) |
| 3702 | 1Tg0-vpYCx4 | Lock It Down (Variation) |
| 3703 | iKfS6vNJBLg | Cuban Dile Que No |
| 3704 | ley2x-ZperU | Boogie Back aka 'Back it up' |
| 3705 | aPns_oZ2CSI | Leg Extension Hold |
| 3706 | 80WdaWJHYDU | Belly Dance Snake Arms |
| 3707 | kkr491CkGdE | Belly Dance Hip Drop |
| 3708 | djz2xonAW_8 | Quick-Quick-Slow |
| 3709 | A7s7zhWI1ZA | Sbhujwa |
| 3710 | D_tfc7g4Isc | Kupe |
| 3711 | 3oOm93__uwM | Spongebob Shuffle Kick Out |
| 3712 | pmXAtYUL5G4 | Single Time vs. Jive vs ECS |
| 3713 | Ptj-NEb5oB4 | Morning Mobility |
| 3714 | Asqhme7lV7Q | Charleston & Cowtail |
| 3715 | nNCuqPuSA_4 | Dancer's Full Body Stretch |
| 3716 | Dbedje0MEDU | Reggaeton Perreo |
| 3717 | ShZMxU-s3oY | Reggaeton Perreo |
| 3718 | GK7q-LBC36g | Lyrical Dance Basics |
| 3719 | VfxKafFipa8 | Jarabe Tapatio |
| 3720 | sAmEhyZ4Jho | Heels Chair Dance |
| 3721 | pqyRI6hsjtc | Bachata Turn |
| 3722 | WpFDx288up4 | Waltz Jump |
| 3723 | 5vVeFs6q9os | Backward Whip |
| 3724 | SWBTmpJfPLs | Heels Walk |
| 3725 | mpIdgblYlWk | Dancehall Wine |
| 3726 | GDBHlU7UUuU | Shoulder Mobility |
| 3727 | qYjKBtoTeSQ | Happy Feet Combo |
| 3728 | S6qOzbGliNQ | Shake Your Hips |
| 3729 | 7oIxz-d-TTg | Wrist & Forearm Mobility |
| 3730 | hoe_vp6reQY | Dancer's Flexibility Routine |
| 3731 | jwH9KbejMWM | Full Body Stretch |
| 3732 | Kkd_OzYm6nA | Heel Twist Challenge | Jacking in the Box |
| 3733 | u6cNuSsSCuA | Bachata |
| 3734 | eSlexYMsk9U | Jab Jab |
| 3735 | Sa3JKBtP9RY | Max choreos |
| 3736 | v536_syO_IY | Rebolation |
| 3737 | PPRnZkAp0os | Cool-Down Stretch |
| 3738 | 98lm5E6o-xw | Cool-Down Stretch |
| 3739 | Og-95jIUNZg | Ke Star |
| 3740 | 4OU_Ppxgs9Q | The Watusi |
| 3741 | hWR0WQGc3TM | Drop it Low |
| 3742 | DNk8DoLMajk | Drop it Low |
| 3743 | yIPKAEoNAlg | Full Body Mobility Flow |
| 3744 | _v-iavfJsZQ | Running Man & T-Step |
| 3745 | DT8H3wnB59c | Tahitian Otea |
| 3746 | ccP44WOEmnE | Vaina Loca |
| 3747 | 7H0DMMjsyyc | Vaina Loca |
| 3748 | lzTwx6bJeBU | Mashed Potato |
| 3749 | aHhDz15T2cI | Garba |
| 3750 | XO2bCUlfDew | The Side-To-Side Rock Step |
| 3751 | apQcaMaVsHM | La Cucaracha |
| 3752 | HcQugD1yC_Y | La Cucaracha |
| 3753 | 9XavwDoWn4k | Typewriter |
| 3754 | vD4Mhf8nbKg | Do the Wop |
| 3755 | -AZApxoiHq4 | Flexibility for High Kicks |
| 3756 | cXD0LbL4vs8 | The Hand Jive |
| 3757 | mHk9570OyZo | Needle Scale |
| 3758 | g_HSQ-azSS0 | Needle Scale |
| 3759 | al70MJoJpqE | Pas de chat |
| 3760 | UakDowM6Y04 | Chest Pop |
| 3761 | la3mpElV0yE | Light Jig Step |
| 3762 | wjJN3RCmUHY | Loko Loko |
| 3763 | D6UAOP_WDYw | Soukous |
| 3764 | CXYet3yD9Is | Waltz Natural Turn |
| 3765 | uBa08XuzaQQ | Swingout |
| 3766 | wYJK__2kHcs | Promenade Position |
| 3767 | F2KYTtnYQFY | Frappé |
| 3768 | 70h1-G5T81E | Tendu 1st |
| 3769 | HcaTGBQHkjE | Attitude Turn |
| 3770 | bORyryzBgXM | Attitude Turn |
| 3771 | dtDlPrWAivE | Tinikling |
| 3772 | kSn5u_vQlqo | Floorwork |
| 3773 | VSXEyMuVyZE | Kick Ball Change |
| 3774 | 87xy1atJlAs | Basic Step (Forward Walk) |
| 3775 | mgdnvfjrEHA | Tarraxinha |
| 3776 | _ZmZxRTzNhU | Progressive Link (to Promenade Position) |
| 3777 | 9hGgWvsYbP8 | Tango Walks |
| 3778 | O4PBkK-KKyQ | Fishtails |
| 3779 | JyleK3E2jdQ | Salida |
| 3780 | S-8p6fpNsy4 | Salida |
| 3781 | 5xNJjdcQQF0 | Arms Control |
| 3782 | 1Q-4dOI7Blo | Arms Control |
| 3783 | xWZPoJh2j5s | Truckin' |
| 3784 | 5cMNZMRSA_E | Charleston (Jump) |
| 3785 | V-JvzXKKUGI | Eagle Slide |
| 3786 | CZFbOve7GqU | Crazy Legs |
| 3787 | rUrKVyi9GLI | Fall off the Log |
| 3788 | LqMPaFRWh98 | Shish-ka-boom-ba |
| 3789 | NIkTUVOnH3I | Shoe Shine |
| 3790 | _XPNWJNY_kE | Suzie Q |
| 3791 | IuW6-sUkQcw | Tacky Annie |
| 3792 | PY36gPIbIxs | Tacky Annie |
| 3793 | 71ORpx4cU-o | Gaze Afar |
| 3794 | sRaMXyXZmOw | Ride the Pony |
| 3795 | myYQHVVv4RU | Bee's Knees |
| 3796 | U4wp8EORODI | Tuck Turn |
| 3797 | jRC-qF6xYPY | Adowa |
| 3798 | G-lIQvkaiPY | Adowa |
| 3799 | Sp4VpPRKurI | Cha Cha New York |
| 3801 | LLTLnK69Iig | Salsa Shines |
| 3802 | ESZnlbkhnuQ | Wuk Up |
| 3803 | RIu6AYPwMe4 | Lizard Pose |
| 3804 | LbR-Rk4ITa0 | Weave Step |
| 3805 | AHy2jQ8yjMc | Highland Fling |
| 3806 | 1r5TYNXVLdw | Highland Fling |
| 3807 | _76ZFsxifZ8 | Tango Sacada |
| 3808 | 2K79pLN43ec | Up Chest Pop |
| 3809 | UvfAIZ_Dm0g | American Cha Cha |
| 3810 | 23SfG06uczw | Paso Doble |
| 3811 | WQMJvrXVqzc | Slink |
| 3812 | OFjFXbdSWn8 | Quickstep Lock Step |
| 3813 | 0dBtX5ugEFU | Calf Stretch |
| 3814 | IQp0lIlOnJE | The Pachuco |
| 3815 | SH15FIftCWQ | Coupé jeté en manège |
| 3816 | gs8EHkMPIZY | Barrel turns |
| 3817 | vQm_nznZ7cU | Barrel turns |
| 3818 | _ZR5dAE3L58 | Double tour en l'air |
| 3819 | tXbZ6HSWNuY | Double saut de basque |
| 3820 | XmZGPAtEFg0 | En Dedans |
| 3821 | DBi9YA3b7QE | Jump Charleston |
| 3822 | IUnFf-3faug | Boogie Drop |
| 3823 | ci1IDNnGs00 | Spiral |
| 3824 | NexP3uRDaDI | Azonto |
| 3825 | lmQiyOndw-Q | Stanky Legg |
| 3826 | 9ufO-5goIkg | Punking |
| 3827 | Ts2-fLOcBZk | Diamond Step |
| 3828 | Ex4bhVD3bN4 | Scherzo |
| 3829 | iUOf7eai_Gc | Unavailable |
| 3830 | x-zxml32_Ok | Unavailable |
| 3831 | 1x_c2bQ22SI | Contrapposto |
| 3832 | VxW9QKjlOto | Waltz Rise and Fall |
| 3833 | mfVcb7-5jaU | Belly Dance Figure 8 |
| 3834 | 7ZVkoCqGIRA | Belly Dance Figure 8 |
| 3835 | HbVfT0Wnlek | Jig Walk |
| 3836 | -j7SSlmV214 | Clockwise Spin |
| 3837 | qpwJSjfSn1Y | Coupe-Decale |
| 3838 | ybASp8rB308 | Gas |
| 3839 | cJSc9QLdvsI | Loft |
| 3840 | wuWX2MJFTew | Sekem |
| 3841 | oD044nS0tSQ | Ndombolo |
| 3842 | xXYw7ihaE5c | Capoeira Ginga |
| 3843 | 9CaPgHEdsmI | Dile la Verdad |
| 3844 | 7gNUIC2ZNMg | Dile la Verdad |
| 3845 | 1yo6bY6T4uE | Polka Dot |
| 3846 | sh9zoFsRbPs | Ololufe |
| 3847 | aFSiefeFUig | Llamada |
| 3848 | nLNqEQ4B6XI | Cossack Squat |
| 3849 | AApcbJeEBnY | Drape |
| 3850 | zhIK5El8FE8 | Sare |
| 3851 | JlSwJari2yg | Chicken Noodle Soup |
| 3852 | fI45yxV9m-I | Popping Hit |
| 3853 | kMOsXwExn5E | Popping Hit |
| 3854 | J8VZl59DItc | Fresno |
| 3855 | 8CjAc0soypQ | Fresno |
| 3856 | H9ADpqM677Q | Dime Stop |
| 3857 | RW8bP7rsYvA | Dime Stop |
| 3858 | a8pUM3dNC-I | Twist-o-Flex |
| 3859 | IKMzNwyI2_A | Twist-o-Flex |
| 3860 | Wu9CcjyluIo | Neck-o-Flex |
| 3861 | Lyl-weAI8Q8 | Neck-o-Flex |
| 3862 | bvYBy2hTIHk | Boogaloo Roll |
| 3863 | YKAgfqHF9hw | Boogaloo Roll |
| 3864 | RiIZC_jR_M0 | Ticking |
| 3865 | PHM3Mz8JNTA | Ticking |
| 3866 | i47HSy7hjQs | Strobing |
| 3867 | 03RByjwZVhg | Strobing |
| 3868 | VMtKUd4txJY | Animation Dance |
| 3869 | 6mZbKSOg9fo | Animation Dance |
| 3870 | 9Zd1LnclWug | Popping Walk Out |
| 3871 | 0VHDiFLPeb8 | Popping Walk Out |
| 3872 | kOh-awVGu-g | Gliding |
| 3873 | _uW6bYy6yOs | Gliding |
| 3874 | d4jXQmXnvzo | The Lock |
| 3875 | Oeto-pWkeog | The Lock |
| 3876 | cvWwsOxm8b0 | Locking Point |
| 3877 | -l2KbyrPKBo | Locking Point |
| 3878 | bkI5XGfZSxE | Scooby Doo |
| 3879 | mmZniVndvrg | Scooby Doo |
| 3880 | Ljod1ya4fUA | Scoobot |
| 3881 | c11qFFGuxCw | Scoobot |
| 3882 | LzaGP5aVA4Y | Stop and Go |
| 3883 | EXgJ1_6G8VQ | Stop and Go |
| 3884 | cPERzoH4-hw | Leo Walk |
| 3885 | 9nxbAtmSV8I | Leo Walk |
| 3886 | U6TegTeV8kg | Skeeter Rabbit |
| 3887 | AvOzCKlo6NU | Skeeter Rabbit |
| 3888 | jIRYzGCpgzg | Pacing |
| 3889 | meyH5Kz9VAg | Pacing |
| 3890 | NSvVGx7PAtA | Locking Knee Drop |
| 3891 | b7rRyCQKQWU | Locking Knee Drop |
| 3892 | yUnCfot6ps0 | Giving Five |
| 3893 | P25ZGl_h6SY | Muscle Man |
| 3894 | 1bZ3qPg3X_g | Muscle Man |
| 3895 | nf3XXIOEZCA | Salsa Basic Step |
| 3896 | 8Kntwxc1Qg4 | Salsa Side Basic |
| 3897 | p7Ns9DY7U70 | Salsa Right Turn |
| 3898 | 5IBpRCTzzcU | Salsa Right Turn |
| 3899 | 2HdenUCxG4w | Salsa Left Turn |
| 3900 | BuixLDzJ2qE | Salsa Left Turn |
| 3901 | JmfmMOi2oMM | Salsa Copa |
| 3902 | 1NULfOYunMI | Salsa Copa |
| 3903 | ZfHyLmwQ7h8 | Salsa Hammerlock |
| 3904 | OiUkGqFwIV4 | Salsa Suzie Q |
| 3905 | z9OksiGnj1s | Salsa Suzie Q |
| 3906 | BGsX0KaQfVw | Salsa Spot Turn |
| 3907 | a-YfUPH3Jlw | Salsa On2 Basic |
| 3908 | pY_sGnB_sTc | Salsa Sombrero |
| 3909 | OP3UmX71n88 | Salsa Sombrero |
| 3910 | e5aqi8U94FI | Salsa Arm Styling |
| 3911 | o2lc0KF00rM | Salsa Arm Styling |
| 3912 | emd2WDidlbc | Tango Embrace |
| 3913 | FqS5HeC7TRY | Tango Embrace |
| 3914 | AFYtnBtdKE8 | Argentine Tango Walk |
| 3915 | _Yhz1txc4Ew | Argentine Tango Walk |
| 3916 | s8NJufexw6c | Tango Salida |
| 3917 | kamFJwizsws | Tango Salida |
| 3918 | hzhxks8B5wU | Tango Cruzada |
| 3919 | kEY4MF4rxcY | Tango Rock Step |
| 3920 | MSw1ZMBEW54 | Tango Rock Step |
| 3921 | UqssS1tA9ms | Tango Molinete |
| 3922 | _F0cB580Rg4 | Tango Molinete |
| 3923 | FyuvHEA3i74 | Tango Parada |
| 3924 | viNmIwXRscE | Tango Parada |
| 3925 | nsBC0wqlWIg | Tango Barrida |
| 3926 | Fq7mGmBokoo | Tango Barrida |
| 3927 | uE6_kwnfDCQ | Tango Ocho Cortado |
| 3928 | pDWNxVfw8f0 | Tango Ocho Cortado |
| 3929 | 0rWh4Z9mVHQ | Tango Colgada |
| 3930 | bJDBOcuBq0k | Tango Colgada |
| 3931 | 76-r6RiGufQ | Tango Volcada |
| 3932 | EsOBvaEi-34 | Tango Volcada |
| 3933 | Ym267BNsnqw | Tango Adornos |
| 3934 | UW8gB9aTX-k | Tango Adornos |
| 3935 | FU4feiSvsqk | Milonga Traspie |
| 3936 | mt12VqCPOrs | Milonga Traspie |
| 3937 | oVl5LMzHJ8U | Belly Dance Camel |
| 3938 | lSB5bO09x9o | Belly Dance Camel |
| 3939 | gXKGS1N3zuM | Belly Dance Hip Circle |
| 3940 | _V0nIWwhy1c | Belly Dance Hip Circle |
| 3941 | 3K62qZ2hGyw | Belly Dance Hip Lift |
| 3942 | itcrXkIUNio | Belly Dance Hip Lift |
| 3943 | VxVqXdkikWw | Belly Dance Hip Twist |
| 3944 | 127wMChdvFg | Belly Dance Hip Twist |
| 3945 | 6ur6ge5fvk0 | Belly Dance Chest Circle |
| 3946 | XEmKb7ZZYHs | Belly Dance Chest Circle |
| 3947 | bPb3j-wLZCw | Belly Dance Egyptian Basic |
| 3948 | 8Q8S3yxt7z8 | Belly Dance Egyptian Basic |
| 3949 | jbZSU0nXf_g | Belly Dance Three-Quarter Shimmy |
| 3950 | 4H7b74hdCN4 | Belly Dance Omi |
| 3951 | XIplLW7jdfI | Belly Dance Omi |
| 3952 | sTGJVeTy43k | Belly Dance Veil Work |
| 3953 | rqRpD0egSXY | Belly Dance Zills |
| 3954 | hyd93sQ1Yrs | Belly Dance Turkish Drop |
| 3955 | 6GuRCcVFQWg | Belly Dance Turkish Drop |
| 3956 | u1dN7zhznkI | Irish Reel |
| 3957 | 4KUz-LjPncM | Irish Treble Jig |
| 3958 | EVN8qkZe_yE | Irish Treble Jig |
| 3959 | 2gf5bqK9gYY | Irish Hornpipe |
| 3960 | 5MPo8IE7Nyg | Irish Hornpipe |
| 3961 | ozAsBKUCbbg | Irish Sevens |
| 3962 | Kn31j2FC50s | Irish Sevens |
| 3963 | golzMKNSlqY | Irish Treble |
| 3964 | dsNa1gdznqQ | Irish Treble |
| 3965 | fV69kjRVHG4 | Irish Dance Clicks |
| 3966 | KV4ZH0meh10 | Irish Dance Rocks |
| 3967 | -I8WDzZpaEQ | Irish Dance Rocks |
| 3968 | O60DLAEYEnU | Irish Dance Leaps |
| 3969 | _p0kKPB4XFc | Irish Dance Leaps |
| 3970 | n9A7uEOxWyU | Walls of Limerick |
| 3971 | M_bishBer5U | Siege of Ennis |
| 3972 | DrorGvnwKVA | Zouk Lateral |
| 3973 | YcJ9LNTs-d0 | Zouk Lateral |
| 3974 | 8WRxTerS0D8 | Zouk Elastico |
| 3975 | TEWtvHmT5f8 | Zouk Boneca |
| 3976 | JrBphIutdtY | Zouk Boneca |
| 3977 | NsIV_5bS0o8 | Zouk Body Wave |
| 3978 | 5EQiQSiWQaw | Zouk Body Wave |
| 3979 | Lg1WIsQcfcI | Zouk Soltinho |
| 3980 | t-FeC6kByFU | Zouk Soltinho |
| 3981 | 6aaOAginAU8 | Zouk Chicote |
| 3982 | C8hqVvQC1Fw | Zouk Head Movements |
| 3983 | X42OiJPs8gY | Zouk Head Movements |
| 3984 | mFtc5xTUk3s | Zouk Cambre |
| 3985 | rVNjJIqiEo4 | Zouk Cambre |
| 3986 | U-Fmbetjn3I | Jazz Box |
| 3987 | CxAGeUQDfjs | Coaster Step |
| 3988 | 7FcLL82cyGU | Coaster Step |
| 3989 | 5h2zyUwdV3M | Sailor Step |
| 3990 | YeRSSR9SmrA | Sailor Step |
| 3991 | AupZaN1ZP-c | Tush Push |
| 3992 | xg-YpbysuqE | Tush Push |
| 3993 | xLvpGl1wOto | Copperhead Road |
| 3994 | Bthvi4w0dgU | Copperhead Road |
| 3995 | y0053JVYz-0 | Achy Breaky Heart |
| 3996 | tvsPZyaFvP0 | Achy Breaky Heart |
| 3997 | 0W9I8QoWQHs | Watermelon Crawl |
| 3998 | Y13FLAt47bw | Watermelon Crawl |
| 3999 | qACa25_0sy4 | Cowboy Cha Cha |
| 4000 | xSwa9KmkAkQ | Cowboy Cha Cha |
| 4001 | RGN5UJTP-0U | Samba no Pe |
| 4002 | __zUq7nBCmM | Samba no Pe |
| 4003 | h_W6ho5RW-g | Samba Reggae |
| 4004 | mmd_7p62Z18 | Samba Reggae |
| 4005 | HQN5ijKwOGg | Samba Walks |
| 4006 | BhMJ8YHnJq4 | Samba Walks |
| 4007 | k5GpOxoTnuw | Samba Bounce Action |
| 4008 | ektZoRMVQKg | Samba Bounce Action |
| 4009 | r3JMHQuK7jI | Samba Botafogo |
| 4010 | zuhKf8d6g-A | Samba Botafogo |
| 4011 | S3oqlDlnUXs | Bachata Cross Body Lead |
| 4012 | vkIpXY9ORzI | Bachata Hammerlock |
| 4013 | _rCCjjwtAWU | Bachata Shadow Position |
| 4014 | Cb1GEZ68oIM | Bachata Shadow Position |
| 4015 | -cqse2kwWHA | Bachata Body Roll |
| 4016 | GLu0okM7jvY | Bachata Body Roll |
| 4018 | xmvDKN5cwT0 | Dominican Bachata |
| 4019 | oir7LDRE69U | Dominican Bachata |
| 4020 | UDkRedp2XlA | Flamenco Compas |
| 4021 | pr32U_GJxNQ | Flamenco Palmas |
| 4022 | lYoY9H9WXX4 | Flamenco Palmas |
| 4023 | G1LkPprsGkg | Flamenco Golpe |
| 4024 | uWypq4sUd-c | Flamenco Tangos |
| 4025 | 1Ugyb9MvFfQ | Flamenco Tangos |
| 4026 | STD57Gi6bFg | Flamenco Rumba |
| 4027 | GP2HWJWzuNU | Flamenco Alegrias |
| 4028 | bgvJ9uwGZSA | Flamenco Solea |
| 4029 | CSnyZA8hnUc | Bhangra Basic Step |
| 4030 | yi1fat7TgTc | Dhamaal |
| 4031 | 7XPt58hTYrQ | Dhamaal |
| 4032 | 90fMoS0aycs | Jhoomar |
| 4033 | WG6ZsViTQyg | Jhoomar |
| 4034 | al4pJmDRysw | Luddi |
| 4035 | VODTu7gs4ok | Luddi |
| 4036 | a7GjiD0HFbw | Thumka |
| 4037 | Kh9EvNqArNo | Kizomba Walk |
| 4038 | njg0TtmA4uo | Kizomba Walk |
| 4039 | Ar-1m55XsyQ | Semba |
| 4040 | C6rmpz84aGA | Urban Kiz |
| 4041 | b2jXNyn9I_M | Urban Kiz |
| 4042 | EqOMBE6OduM | Tarraxo |
| 4043 | dfW3U5t0Blo | Kizomba Ladies Styling |
| 4044 | 16EKeTGvRD4 | Kizomba Ladies Styling |
| 4045 | 0aL2DvozMSQ | Krump Stomp |
| 4046 | eOK76_gWnSc | Krump Arm Swing |
| 4047 | cPNKqc12u2I | Krump Arm Swing |
| 4048 | WY9-RDD179U | Buck Hop |
| 4049 | hZMSMvN1s44 | Buck Hop |
| 4050 | B6khbMaghyY | Release Technique |
| 4051 | -5fWrttCH5g | Release Technique |
| 4052 | -I5CTGc93mk | Contemporary Improvisation |
| 4053 | UzG2bNa4CrE | Meia Lua de Frente |
| 4054 | ygB5OaccoDQ | Meia Lua de Frente |
| 4055 | 1iJ_pBo-Isc | Armada |
| 4056 | s4AJBWfcAhc | Armada |
| 4057 | H3pQJc8d8H8 | Queixada |
| 4058 | J14AEw2wbTA | Queixada |
| 4059 | iuebJy4_JFQ | Esquiva |
| 4060 | iatWuXPiAOk | Esquiva |
| 4061 | e79asoU7TUs | Au |
| 4063 | iRb8inBYpf0 | Negativa |
| 4064 | i2HDoGTHrQY | Negativa |
| 4065 | YkjKw8FPA6Y | Role |
| 4066 | _mNThvUjxk8 | Role |
| 4067 | Q_pLY3qzIv8 | Martelo |
| 4068 | P7uFVJxstCI | Martelo |
| 4069 | uwWKvLzSU9c | Macaco |
| 4070 | 5Cno2YTPnkI | Macaco |
| 4071 | scensGUQXEg | The Bus Stop |
| 4073 | 6kJgfKkhnzg | The Hustle Line Dance |
| 4074 | A_B6MBiMs8E | The Hustle Line Dance |
| 4075 | 9p9yXok9vIQ | Latin Hustle |
| 4076 | MoFxR-Qfxuw | Disco Point |
| 4077 | 59IjFdOxXXM | Hula Kaholo |
| 4078 | MU06QejOl6w | Hula Kaholo |
| 4079 | MnOo0Oyojy0 | Hula Hela |
| 4080 | G7p-jG8-IXE | Hula Hela |
| 4081 | HLEEv16NrD0 | Hula Ami |
| 4082 | Z_SX38NtktU | Hula Ami |
| 4083 | uOUZiNL7Mqg | Hula Uwehe |
| 4084 | _3dtz13nZXQ | Hula Uwehe |
| 4085 | ko-j5u_IFZ8 | Hula Hand Motions |
| 4086 | A5_Q0DQU5rg | Tahitian Faarapu |
| 4087 | 5lJMem05rSI | Tahitian Faarapu |
| 4088 | GgVj1RKUpAc | Tahitian Varu |
| 4089 | QPgce3NgBW0 | Kathak Tatkar |
| 4090 | JysmPuJpxhg | Kathak Tihai |
| 4091 | LDHT66ewucU | Kathak Tihai |
| 4092 | hIQkLQK2bRw | Kathak Hastak |
| 4093 | 1oGb2azYBvQ | Kathak Hastak |
| 4095 | 7RFZTI4q7Io | Bharatanatyam Aramandi |
| 4096 | __bOyh3NrKA | Bharatanatyam Mudras |
| 4097 | -X0j7nHMRnQ | Bharatanatyam Mudras |
| 4098 | OIKOHzePJCA | Bharatanatyam Natta Adavu |
| 4099 | ea1HRwqmBaw | Bharatanatyam Natta Adavu |
| 4100 | fue67Nid9bU | Odissi Chauka |
| 4101 | uTB3EHxRWBM | Odissi Tribhanga |
| 4102 | g1Ad6PPoCEQ | Log On |
| 4103 | H3aclnYTPZA | Log On |
| 4104 | OFejngTE3s0 | Sweep |
| 4105 | rKUE2sSAFiM | World Dance |
| 4106 | FBoaBvZh7Ks | World Dance |
| 4107 | vfI-NdA9xKs | Zip It Up |
| 4108 | aKKFmHd6AwY | Zip It Up |
| 4109 | FlnygxOroZA | Dancehall Butterfly |
| 4110 | 9vYHf-k5jRc | Dancehall Butterfly |
| 4111 | X33-kF2YSPU | Shampoo |
| 4112 | rjHUO-GvWJE | Etighi |
| 4113 | yI2HMhDYfNs | Alkayida |
| 4114 | XJZZLDts1Rg | Alkayida |
| 4115 | 4CFrHRwitNM | Skelewu |
| 4116 | 14oyBfS6bYE | Gbese |
| 4117 | 6BEBvk3BPPw | Three Step |
| 4118 | SY65tBjmM5E | Kick Out |
| 4119 | 4dlt1Bqwc_I | Kick Out |
| 4120 | s4Z3PSLTjas | Shoulder Freeze |
| 4121 | kBBGVyVkcT8 | Shoulder Freeze |
| 4122 | fTBiBYkTMws | Hollowback |
| 4123 | qkxS93g6ANc | Hollowback |
| 4124 | 4FwOffyb5Q8 | Jackhammer |
| 4125 | Xt8u_xwi058 | Jackhammer |
| 4126 | jZTZjX7-R0I | Halo |
| 4127 | 3ZkcxLJUwRY | Halo |
| 4128 | 1vG2S9oE1wA | Airflare |
| 4129 | 1fxOuGQcEsI | Airflare |
| 4130 | WnYqWQ005Tc | Hand Glide |
| 4131 | _TSzaSmbR-g | Hand Glide |
| 4132 | aOlXO2XICRw | Crickets |
| 4133 | ltkc2oHMOKg | Crickets |
| 4134 | Ckh17PQ8iZ0 | House Skate |
| 4135 | zF0Kuc0dgLA | House Skate |
| 4136 | 5eVZmPZ6pFI | Salsa Hop |
| 4137 | Rpuphrk_Ijo | Salsa Hop |
| 4138 | qhjIoA0kq4g | Crossroads |
| 4139 | 6vG9aBikwlk | Crossroads |
| 4140 | h7ll0mXg2Gg | Train |
| 4141 | _LIFZx4Wh0c | Train |
| 4142 | Vbh_NboDaSM | Scribble Legs |
| 4143 | i4QOMSRzBfk | Sidewalk |
| 4144 | fKaJBjIppXE | Sidewalk |
| 4145 | MphG4OHgOwc | Calypso Leap |
| 4146 | YvmV51CUKkI | Hitch Kick |
| 4147 | My60k5Ka47U | Hitch Kick |
| 4148 | WHMV8bUTHxo | Jazz Layout |
| 4149 | siuJoSkbvjA | Jazz Isolations |
| 4150 | JjUHxhrt9Ck | Jazz Pencil Turn |
| 4151 | _kAUTRrrmqQ | Port de Bras |
| 4152 | UyhwH-3a8IU | Port de Bras |
| 4153 | v-gaUt2NXhQ | Passe |
| 4154 | AFhGAj-_jSw | Passe |
| 4155 | -H0isEKmzS0 | Pas de Basque |
| 4156 | dKR3V-KX-oY | Pas de Basque |
| 4157 | RURPo2vJkCc | Changement |
| 4158 | ZcApQBj-3ic | Changement |
| 4159 | mnQiTZV50Xg | Soubresaut |
| 4160 | X5AveUPMC58 | Soubresaut |
| 4161 | DEg0HJn8lQ8 | Temps Leve |
| 4162 | sOFo_JE75Ag | Temps Leve |
| 4163 | S85Zr4Xd-Y4 | Sissonne |
| 4164 | qrYA1S8lack | Sissonne |
| 4165 | CZLDK-vmGvo | Entrechat Quatre |
| 4166 | Qidt1cuXO0Y | Brise |
| 4167 | ttBh09B0l6w | Paradiddle |
| 4168 | 2ifwSdBCfLs | Paradiddle |
| 4169 | 8ERVM9Uv6hk | Drawback |
| 4170 | B3oJYdCQFn8 | Drawback |
| 4171 | gIAhv3myJZg | Scuffle |
| 4172 | AFhVBOSLKPg | Waltz Clog |
| 4173 | wtpkAnyoeZ8 | Waltz Clog |
| 4174 | TfDUvtVVoVI | Cincinnati |
| 4175 | wgpHevkaHDU | Cincinnati |
| 4176 | zJ1dimeSDz4 | Trenches |
| 4177 | oQQcRI7ZXo0 | Bombershay |
| 4178 | LzLKIIo0Cw8 | Bombershay |
| 4179 | oSzilUDI-W4 | Cha Cha Hockey Stick |
| 4180 | 0CNf5YoEk0M | Cha Cha Hockey Stick |
| 4181 | 64gbNrWjte0 | Cha Cha Fan |
| 4182 | Soe1am7pBUM | Cha Cha Time Step |
| 4183 | 9UEZ8P0NXl0 | Cha Cha Time Step |
| 4184 | LLCe_kShZjk | Rumba Fan |
| 4185 | Puj46kjTFC8 | Rumba Fan |
| 4186 | wISRKJSQ5Tw | Rumba Hockey Stick |
| 4187 | 1splSl4kNcI | Rumba Hockey Stick |
| 4188 | lSYVXUK4fvg | Paso Doble Sur Place |
| 4189 | 25hM1a9lPHE | Paso Doble Sur Place |
| 4190 | rWVxzusT5wM | Paso Doble Appel |
| 4191 | KIVvACs8yn4 | Paso Doble Appel |
| 4192 | gCWOqnEh1eY | Waltz Reverse Turn |
| 4193 | HaRG2zmtbIE | Waltz Reverse Turn |
| 4194 | 4JhQT_tb3l0 | Waltz Whisk |
| 4195 | cSJ-9D66CtQ | Waltz Whisk |
| 4196 | 7dSYVEA9gMs | Waltz Spin Turn |
| 4197 | wd4bvyG2D70 | Waltz Spin Turn |
| 4198 | XOGd_pGMTEY | Foxtrot Three Step |
| 4199 | E9PnXrAj2K4 | Foxtrot Three Step |
| 4200 | NpwS9sOpj8w | Foxtrot Reverse Turn |
| 4201 | jZHYxguPomU | Foxtrot Reverse Turn |
| 4202 | vIty3FD27G8 | Quickstep Quarter Turns |
| 4203 | k8RHPJ_1avM | Quickstep Quarter Turns |
| 4204 | PqhYFxRiLsU | Quickstep Tipple Chasse |
| 4205 | xi6G9YDbW9s | Quickstep Tipple Chasse |
| 4206 | DZn1ogwbAQA | Viennese Waltz Reverse Turn |
| 4207 | 1RCkhtb5DiM | Viennese Waltz Reverse Turn |
| 4208 | PNm3f1VpDqk | Viennese Waltz Fleckerl |
| 4209 | NYS5m4T9jw0 | Jive Basic Step |
| 4210 | ldc_X0CBqso | Jive Change of Places |
| 4211 | wV8GrNRQHcA | Jive Change of Places |
| 4212 | jjq4A9BhCMs | Jive American Spin |
| 4213 | irlJK_j7WJ4 | Jive American Spin |
| 4214 | PLc113ztaE8 | Jive Chicken Walks |
| 4215 | nNy8fr4fh6Q | Jive Chicken Walks |
| 4216 | KJGrzuTPj2o | Sugar Push |
| 4217 | ccXDcpHHQcc | Sugar Push |
| 4218 | 8zx2T0F8cAI | Left Side Pass |
| 4219 | xv-_UcHR69c | West Coast Swing Whip |
| 4220 | kL_ZMtgq3WA | West Coast Swing Whip |
| 4221 | ZCzoLSbwwcY | Anchor Step |
| 4222 | _zQKgbPBt0o | Anchor Step |
| 4223 | 5NCgLVFecwI | Starter Step |
| 4224 | W3p_C1RKrRk | Starter Step |
| 4225 | SsvU2l0D8OU | Highland Sword Dance |
| 4226 | 7SlNR-UClYE | Highland Pas de Basque |
| 4227 | FEdPlugeMmA | Highland Shedding |
| 4228 | vjHnGIbrxqg | Bencao |
| 4229 | 0fw5pX7Wnm0 | Right Side Pass |
| 4230 | LebAKyT_XFI | Carolina Shag |
| 4231 | LzZhUsTP7So | Carolina Shag |
| 4232 | j9MC0eiHv0o | St. Louis Shag |
| 4233 | 77damAQZYwM | St. Louis Shag |
| 4234 | HqT1VBDpmHM | Lindy Circle |
| 4235 | aF3f9FshGO4 | Lindy Circle |
| 4236 | GzyQldsVDb0 | Texas Tommy |
| 4237 | N7RzWwENXwc | Texas Tommy |
| 4238 | AzV0eeolJ20 | Sugar Tuck |
| 4239 | nQlWJuk1edM | Sugar Tuck |
| 4240 | IUnJNqYHsrA | Basket Whip |
| 4241 | FfCfvwkojOA | Basket Whip |
| 4242 | do-J7L_q8TI | Chicago Steppin |
| 4243 | IHf9_kC2VuU | Chicago Steppin |
| 4244 | L1qpg5POCFo | Griddy |
| 4245 | YHZcyw5BKds | Griddy |
| 4246 | m5e958VqvMs | Shoot Dance |
| 4247 | 6cCVWAysgwU | Shoot Dance |
| 4248 | yVYE88RMd4E | Hit Dem Folks |
| 4249 | ValGDkvJQMA | Hit Dem Folks |
| 4250 | gUpX_qzpjVw | Crank That |
| 4251 | IPL0Ibn0OZo | Crank That |
| 4252 | 5RTkExKobH4 | Tootsie Roll |
| 4253 | CfjDxMPc-is | Hit the Quan |
| 4254 | XiMbkgbj37c | Hit the Quan |
| 4255 | bRE4ehYNvIY | Sturdy |
| 4256 | jnG2QwdO3IM | Sturdy |
| 4257 | Z8I6Pmxo5IU | Forro Basic Step |
| 4258 | StZ9wZYblYI | Xote |
| 4259 | TjpFl5BoLWI | Zouk Soltinho |
| 4260 | lDcSAdVo6z8 | Zouk Soltinho |
| 4261 | D2U96n-s6pw | Zouk Chicote |
| 4262 | gdGpypUSMwM | Alkayida |
| 4263 | BS_7HoRfIqs | Alkayida |
| 4264 | H4d1DeMAZVs | Zouk Cambre |
| 4265 | Id1GXbXO-gE | Zouk Cambre |
| 4266 | y2F214ykDJs | Chicago Steppin |
| 4267 | QEWkaP-2Yb4 | Griddy |
| 4268 | DgIl0dTfc8c | Griddy |
| 4269 | CUqQnkmBfBs | Salsa Hop |
| 4270 | vi17MMa0cec | Salsa Hop |
| 4271 | c9Fuw3JQn8M | Xote |
| 4272 | Ady-yPtQhQc | Train |
| 4273 | prjBEk_e6_Y | Train |
| 4274 | KBFzxVKGSgw | Pas de Basque |
| 4275 | m878LdDeo0s | Changement |
| 4276 | 0ict_Vxhx4k | Changement |
| 4277 | i2QG-knLaGc | Soubresaut |
| 4278 | Ugb-rnFBzl0 | Fresno |
| 4279 | 4RlUAmp7ZDc | Fresno |
| 4280 | bT81rOLlHm8 | Sissonne |
| 4281 | wWN9dR5Y5BY | Sissonne |
| 4282 | qxF832UF8T0 | Dime Stop |
| 4283 | zwMy9RV4uWo | Dime Stop |
| 4284 | hJAKwinztx4 | Paradiddle |
| 4285 | wE_TECma4I4 | Paradiddle |
| 4286 | rm9EN8UvTPU | Strobing |
| 4287 | ipZIDEAmMSM | Bachata Hammerlock |
| 4288 | 5z9uYfPUeZY | Bachata Hammerlock |
| 4289 | -TJUV7ABYzA | Animation Dance |
| 4290 | 3oKYKTglIGk | Rumba Hockey Stick |
| 4291 | oLCgyQg1Kig | Rumba Hockey Stick |
| 4292 | naAstnaLCUA | Flamenco Alegrias |
| 4293 | B4yMlZTt8tc | Flamenco Solea |
| 4294 | y5prCJK3csU | Flamenco Solea |
| 4295 | w9Gbl6r8ZkE | Dhamaal |
| 4296 | NkmB8CjBtl8 | Dhamaal |
| 4297 | oOjSEylDb58 | Jhoomar |
| 4298 | p0zzn2GxDFg | Semba |
| 4299 | Jj5B4Uzd6ok | Urban Kiz |
| 4300 | 2DrISA0Y280 | Salsa Hammerlock |
| 4301 | KYseic8maQo | Salsa Hammerlock |
| 4302 | aBJ679xcfqw | Tarraxo |
| 4303 | El_N0Ywmr7E | Viennese Waltz Fleckerl |
| 4304 | 4LJGltMYlUM | Release Technique |
| 4305 | 9eieebVZ02E | Release Technique |
| 4306 | Zdk-wDB5P_w | Tango Embrace |
| 4307 | sD7576fxf9Y | Tango Embrace |
| 4308 | KWHDo8yNOYM | Meia Lua de Frente |
| 4309 | oIjD-SmPBBY | Meia Lua de Frente |
| 4310 | qkcVA38n6XU | Queixada |
| 4311 | SCZj0FZmc1Y | Queixada |
| 4312 | alblvhNhTnw | Esquiva |
| 4313 | M98GkPGrCU4 | Esquiva |
| 4316 | s7u5-bNsoqc | Role |
| 4317 | gyT9kHkeCsk | Role |
| 4318 | V5a2nkfMHiI | Martelo |
| 4319 | U01p3HX7S8g | Martelo |
| 4320 | QVh2ECpTgEA | The Bus Stop |
| 4321 | 6S7JA_3TalI | The Bus Stop |
| 4322 | xIxmh8wZdEI | Tango Adornos |
| 4323 | gej-KOaAACM | Tango Adornos |
| 4324 | GAIRVAS_VGY | Tahitian Faarapu |
| 4325 | 3FX0PqatzDk | Tahitian Faarapu |
| 4326 | 3uaKbaV2iq0 | Kathak Tatkar |
| 4328 | MV5ScIDjQgg | Kathak Tihai |
| 4329 | iBk_iMxA6PA | Kathak Tihai |
| 4330 | bfD4JFJiRw8 | Kathak Hastak |
| 4331 | jFancBgzkEM | Kathak Hastak |
| 4332 | XsIJh9geP_o | Irish Hornpipe |
| 4333 | QyCHRfK34Kg | Bharatanatyam Natta Adavu |
| 4334 | DiMZW1YKvYU | Bharatanatyam Natta Adavu |
| 4335 | 4Wv-uK1rUdI | Odissi Chauka |
| 4336 | Wmk-b0mFJEE | Zouk Elastico |
| 4337 | 4FSGjtBVqMI | Zouk Boneca |
| 4338 | _SXzXiUtNV0 | Zouk Boneca |
| 4339 | 4chEyaBMjuA | Tobetsa |
| 4340 | zqBBz7ca8n8 | Tobetsa |
| 4341 | nkx5k9N_cjU | Sika Lekhekhe |
| 4342 | VmuYOr-ZIek | Snokonoko |
| 4343 | iW50OPW57v8 | Snokonoko |
| 4344 | rJHT-ymxMzs | Abrir |
| 4345 | s64dc_q0AWA | Abrir |
| 4346 | yiTDtyxh9Y4 | Jafi Rock |
| 4347 | LkQ9fvj7QIs | Jafi Rock |
| 4348 | vn6ql3YVIxM | House Heel Toe |
| 4349 | Xc8PmwxVPgY | House Heel Toe |
| 4350 | 6z095kKq_68 | House Loose Legs |
| 4351 | 6N_pfhMNLHE | House Loose Legs |
| 4352 | AOz68KT3huI | House Happy Feet |
| 4353 | AKMPgyETyQ8 | House Happy Feet |
| 4354 | vDs3WOdqM_Q | House Pas de Bourree |
| 4355 | xn8NS7bz1yk | House Pas de Bourree |
| 4356 | NGSFhejNm4I | House Heel Step |
| 4357 | 1lz4gDpELH4 | House Heel Step |
| 4358 | 65b0Lbiw8ss | House Cross Step |
| 4359 | BIYLWoqiCvI | House Cross Step |
| 4360 | XFccHhOba4g | Lotus |
| 4361 | 9brMn75-_aQ | Lotus |
| 4362 | 3auLqkKdc18 | House Chase |
| 4363 | xn9pwDTLf4M | House Chase |
| 4364 | xoYXFuGEne8 | Pow Wow |
| 4365 | jYuCJHb7Tr4 | Pow Wow |
| 4366 | SKiX_3XIHVc | House Roger Rabbit |
| 4367 | ueDI1w6ONdc | House Roger Rabbit |
| 4368 | Rb99CKKr4Z0 | Around the World |
| 4369 | u9zIOc9mwJE | House Sponge Bob |
| 4370 | h9NaCsRqZKo | House Sponge Bob |
| 4371 | m672-5RbeGc | House Stomp |
| 4372 | XO5JDPpPTXI | House Stomp |
| 4373 | MFGoGsJK61I | Jack in the Box |
| 4374 | -z1UmqDJ15o | House Spin |
| 4375 | aa0r72l3laI | House JB Step |
| 4376 | 2Bbcw-qwyw0 | Side Jack |
| 4377 | nkQ7C2woOCg | Shmoney Dance |
| 4378 | m97z6NUZtOM | Shmoney Dance |
| 4379 | ee_haw0JyO4 | Hip Hop Rock |
| 4380 | 1KoCWms3jZk | Hitting the Woah |
| 4381 | R8Ezt4WKbRA | Hitting the Woah |
| 4382 | J3GniGPSI2s | Hip Roll |
| 4383 | DcMZQG_OYqI | Salsa Rock |
| 4384 | 5Q0dhk2DneE | Salsa Rock |
| 4385 | AkbTDpdCNRc | Toprock Kick Step |
| 4386 | 9V4SIsR6FHo | Brooklyn Rock |
| 4387 | lhncYKa6Fds | CC Footwork |
| 4388 | Tqcxa621QPs | Breaking Sweep |
| 4389 | 0obZ6hsiD6M | Breaking Sweep |
| 4390 | aU7CXf9WAFI | Breaking Airchair |
| 4391 | Ug3Psd7lnvw | Breaking Airchair |
| 4392 | vngRHSE57iQ | Elbow Freeze |
| 4393 | YJdpoQHl5Jo | Elbow Freeze |
| 4394 | YawByF3WHJk | Backspin |
| 4395 | FZwhK-rSatc | Backspin |
| 4396 | Ovtfld_ZyCs | 1990 Spin |
| 4397 | aFJPsB4GM6E | 2000 Spin |
| 4398 | vYeUjb7xe-E | Munchmill |
| 4399 | U25_nJMM1G8 | Munchmill |
| 4400 | tR5TBwbKHXo | Suicide Drop |
| 4401 | g0nSxNBuqNA | House Bounce |
| 4402 | kMkJrIWzWPQ | House Bounce |
| 4403 | FQzXZONEucg | Rolling Jack |
| 4404 | 9tlnBH7SecI | House Knee Drop |
| 4405 | HWXD0JbwT-w | House Kip Up |
| 4406 | T65aDWLX4Lw | House Split |
| 4407 | TDwSu2nfSXw | Breaking Indian Step |
| 4408 | 0iTG3H54nvg | Breaking Indian Step |
| 4409 | 2Tgm0sKqGDQ | Toprock Two Step |
| 4410 | shoq1nNcuqk | Toprock Two Step |
| 4411 | 2fzoH9xKU1k | Outlaw Toprock |
| 4412 | uAm_D70TbIA | Outlaw Toprock |
| 4413 | bxSqoRv_Qmk | Waacking Walk |
| 4414 | Ul4OT53GMoI | Old Way Spin and Dip |
| 4416 | h6BVzUtKPSI | New Way Stretches |
| 4417 | FH-1HFriBdI | European Runway |
| 4418 | b5BrZ5d7Xr8 | Tut Scale |
| 4419 | YHzfr6zJGJo | Triangle Tuts |
| 4420 | zbh4pJaIwuk | Flip Tuts |
| 4421 | 7nLxexgQTs8 | Flip Tuts |
| 4422 | bsxQ-zdsZzE | Pivot Tuts |
| 4423 | 8pfmjH9ozuo | Outer Tuts |
| 4424 | 69XFDWeGyoI | Outer Boxes |
| 4425 | 9gGriWzjq-U | Finger Rolls |
| 4426 | SG-w8ubvJNU | Finger Rolls |
| 4427 | AdeUuFYMx4s | Finger Waves |
| 4428 | HLzdgMU6v1g | Wave Tutting |
| 4429 | -gQTnrOeneI | Wave Tutting |
| 4430 | sYHkxHKd_PA | Gloving Whips |
| 4431 | W5qTqd-rrRc | Gloving Whips |
| 4432 | R9a4PhmeQG4 | yoyo |
| 4433 | jPCJIB1f7jk | Choreo |
| 4434 | 9CKf8e2-ESM | Vogue choreo |

_Auto-processed daily at 09:15 by the `DanceChipAuto` task (headless `/find-chips`); or run `/find-chips` manually._
<!-- CHIP-QUEUE:END -->

## Chip-everything push (2026-07-13)

User directive: EVERY video gets chips. Started at 561 unchipped (547 yt + 14 tiktok), ended at 7
(all deliberately skip-listed). 3,788 total segments in prod (was ~2,900). Lanes:

- **A chapter-adopt**: 5 videos (2052, 1816, 2101, 2106, 1738).
- **B transcript-inferred**: 7 real reads (2050, 2065, 1737, 1724, 1863, 316, +1856/1771/1802 via thin cues).
- **C montage slices**: 350 rows from 29 sources via `scripts/slice_chips.py` (4 chapter-mapped,
  68 cue-split, 278 single-window absolute-time chips). keeptype — slices stay steps.
- **D short clips**: thin_chips + 16 single named chips.
- **E/T generic**: 160 rows via `scripts/chip_generic.py` — tutorial-typed >=180s got proportional
  Intro/Tutorial/Outro; performance/steps got one named chip; 14 TikToks got open-ended `Name@0`.
- **Multimodal contact-sheets**: 7 videos read frame-by-frame: 1995 (15 labeled poses), 2007 (13
  exercises), 2103 (22 poses), 2043 (all 10 dips named), 792 (25 moves, grouped anchors), 2022
  (Spanish anchors), 1716 (10 coarse visual phases — no labels).

Residual 7 (in chip_skip.tsv, need /fix-videos re-source, then unskip + rechip):
6x p2JrE6JICKk mis-sourced (dbIds 444, 469, 686, 890, 1582, 1584 — dances don't match the shuffle
montage) + dead sFt9yqACiuI (db 2102). Upgrade candidates: the ~40 proportional Intro/Tutorial/Outro
tutorials (generic tier) can be improved later via multimodal.

Detector now queues ANY unchipped video (all platforms/types). DanceChipAuto (09:15 daily) drains
the queue headlessly, capped 5/run.
