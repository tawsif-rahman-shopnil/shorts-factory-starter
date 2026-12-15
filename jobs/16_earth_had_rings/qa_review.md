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
