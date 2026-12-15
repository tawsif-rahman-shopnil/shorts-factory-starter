# 16_earth_had_rings - delivery report

**DELIVERED**: every hard check passed.

- title: পৃথিবীরও যদি বলয় থাকত, কেমন দেখাত বাংলাদেশের আকাশ?
- length: 72.8 s, 2184 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2788/2788 packets identical to the voice, decoded PCM identical (md5 82e5ff3601d04bc6c6804003cb088d27)
- LENGTH PASS: video 72.8 s vs voice 72.8 s (+0.0 frames)
- SYNC PASS: max 13.7 ms, mean -1.9 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [51, 46, 49], "caption": 132, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 341, "youtube_description_bytes": 417}

## Loudness

- -17.2 LUFS integrated, peak -0.4 dBFS

## QA warnings (6), with frames

- SHIMMER f1336 (44.53 s): 21 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1337 (44.57 s): 49 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1338 (44.60 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1622 (54.07 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1825 (60.83 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1828 (60.93 s): 19 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review for 16_earth_had_rings

Reviewed all 55 caption samples from the finished MP4. The ring reads clearly as a thin line at the equator and a broad arch from the rooftop. The rocket stays distinct from the rock and ice lanes. The unfinished sketch and question mark lead back to the rooftop, where the arch fades by f2183. Both characters are generic cartoons. The captions are legible at phone size and clear of both faces.

The earlier CAPWIDE warning for caption 52 at f2053 is acceptable. “সবচেয়ে সুন্দর আকাশটা…” fits on one line with space on both sides at f2053, across the cut from f2081 to f2082, and at f2121.

## Six SHIMMER warnings

I checked each flagged frame against its neighbours in the MP4 and located the changing pixels on the 90 × 160 QA grid.

| Frame | Pixels | What changed |
| --- | ---: | --- |
| f1336 | 21 | The calendar page swings upward. Its left edge and the snowflake strokes move across the blue backing. |
| f1337 | 49 | The page turns toward the camera, moving the bright snowflake and top edge through the largest part of the turn. |
| f1338 | 11 | The snowflake and page edge shift into their final position. The page settles by f1340 and the wall stays steady. |
| f1622 | 6 | Two rock outlines above the rocket and four ice edges below it move left across the belt. Their motion continues through f1620–1624. |
| f1825 | 6 | The scientist turns toward the book. Three pixels follow his brow and glasses and three follow the map outline at the bottom of the frame. |
| f1828 | 19 | The view starts tilting down. The glasses, near edge of the book and curved map lines shift together as the page rises in frame. The shelf and wall remain steady. |

All six warnings follow visible motion. I found no flicker on fixed surfaces or captions and no story changes were needed.

## Technical checks

All hard checks passed, including CAPWORDS, BLACK, FLICKER and STUTTER. The 1080 × 1920 H.264 yuv420p video runs at 30 fps for 2,184 frames. Video and voice both end at 72.8 seconds. The single audio stream matches all 2,788 voice packets and the decoded PCM hash. Maximum caption timing error was 13.7 ms against the 20 ms limit. Loudness was −17.2 LUFS with a −0.4 dBFS peak.

APPROVED 2812da16c3499a54629246910e6332ec

## stills_review.md

# Job 16 stills review

Reviewed all 34 opening and midpoint stills at phone size, plus the last frame of each of the 17 beats from the gate probes. Each beat has a clear subject.

- **Rooftop and span.** The viewer’s gaze leads to the bright arch. The wide shot shows both ends above the skyline, and the thought bubble frames the whole view at frame 241.
- **What if, plane, thread and north.** The ring wraps behind Earth, lines up with the red equator at frame 474 and reads as a thin stripe between the palms at frame 649. Both map dots sit clearly above the equator.
- **Bridge, night, shadow and winter.** The south compass, brightening arch and curved shadow across the sunlit town are distinct. The calendar and the viewer’s folded arms make the change of season easy to follow.
- **Obstacle, fragments and detour.** The dotted route stops at the ring. The red rocket stands out against the dark rocks and blue ice, then clears the belt.
- **Scientist, ancient, uncertain and missed.** The scientist looks down at the sepia globe. The unfinished pencil arc and question mark are clear by frame 2081. The return to the same tank and window makes the ring’s disappearance legible at frame 2183.

Both people are generic kit cartoons. Their faces stay above the 62–76% caption band. I found no unintended clipping, blocked subjects, gaps in the sets or public-figure likenesses.

The gates passed with one warning, CAPWIDE for caption 52 at frame 2053. “সবচেয়ে সুন্দর আকাশটা…” fits on one line across the cut. At frames 2081, 2082 and 2088, the white lettering leaves at least 65 pixels on each side in the 540-pixel previews and clears both the sketch and the viewer’s face. No story or caption changes were needed.

APPROVED 2f1c2212e945e88b645a8d9d2b9b988b

## Gates report

# Gates - 16_earth_had_rings

**PASS**: 0 hard, 1 warnings, 0 waived

## Warnings

- CAPWIDE cap52 x1 frames 2053-2053: 22 chars "সবচেয়ে সুন্দর আকাশটা…"

## Notes

- timeline word timings within 0 ms of words.json
