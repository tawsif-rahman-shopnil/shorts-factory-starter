# 13_sun_disappeared_right - delivery report

**DELIVERED**: every hard check passed.

- title: সূর্য উধাও হলে আরও ৮ মিনিট রোদ থাকবে কেন?
- length: 62.7333 s, 1882 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2402/2402 packets identical to the voice, decoded PCM identical (md5 6464b770341a9d018085ece47407edd9)
- LENGTH PASS: video 62.7333 s vs voice 62.72 s (+0.4 frames)
- SYNC PASS: max 16.7 ms, mean -1.8 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [41, 40, 39], "caption": 100, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 371, "youtube_description_bytes": 318}

## Loudness

- -17.5 LUFS integrated, peak -0.3 dBFS

## QA warnings (5), with frames

- SHIMMER f1328 (44.27 s): 14 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1717 (57.23 s): 15 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1718 (57.27 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1719 (57.30 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1720 (57.33 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review — 13_sun_disappeared_right

Reviewed all 55 caption samples from the finished MP4. The last point of light stays visible after the Sun vanishes, the stopwatch reaches 08:20, and Earth's straight path separates clearly from the dotted orbit. The shopper's face stays clear of the captions. The three CAPWIDE captions at f971, f1375 and f1596 each fit on one line with both margins visible in the MP4.

All hard checks passed. The 1080×1920 H.264 yuv420p video runs at 30 fps for 1,882 frames and ends 0.4 frames after the voice. The single audio stream matches all 2,402 voice packets and the decoded PCM. Caption words and order match the script, with a maximum timing error of 16.7 ms. Loudness measured −17.5 LUFS with a −0.3 dBFS peak.

## SHIMMER warnings

I compared f1325–1332 and f1715–1722 at phone size and inspected the flagged areas at full resolution. Pixel counts refer to the 90×160 QA image.

| Frame | Pixels | What changed |
| --- | ---: | --- |
| f1328 | 14 | All 14 samples lie in one column along the left inside edge of the thermometer tube. A narrow dark step moves down the edge as the camera follows the falling level. It is barely visible at phone size. The wall and caption stay steady. |
| f1717 | 15 | Earth rises along the left side of the orbit. The flagged pixels sit on the two sides of the passing globe. |
| f1718 | 12 | Both groups move up and right with Earth as it rounds the upper-left arc. |
| f1719 | 8 | The groups follow the globe's rim farther up the arc. The orbit line stays continuous behind it. |
| f1720 | 7 | The remaining changes track Earth as it approaches the top of the orbit. The star field and caption remain steady. |

The brief edge change and the orbital motion leave the shots readable. No correction is needed.

APPROVED cc9a00335bc5e47edef4f5cbcc60aef1

## stills_review.md

# Stills review — 13_sun_disappeared_right

All 15 beats read at phone size in the 30 opening and midpoint stills. The shopper is the only person on screen. She is a generic kit cartoon, and her full head and glasses stay above the 62–76% caption band even in the close-up at f480. The storefront, sky and star field fill the frame. I found no unintended clipping, gaps in the set or public-figure likenesses.

## Visual checks

- **vanish, unaware, flight, glint** — At f67 the Sun is gone and the gold point and two trailing dots stand out against the stars. The stopwatch, Earth and light are distinct at f340. The glint is easy to spot on the shopper’s glasses.
- **wait, dark, moon, reflection** — The clock hands read clearly. The striped awning anchors the tilt toward the sky. The Moon keeps a distinct outline at f805. Gold and blue separate the incoming and reflected rays at f912.
- **pull, tangent** — The inward arrow points to the empty circle. At f1164 the straight blue track separates clearly from the dotted orbit.
- **freeze, leaf** — The full thermometer is visible at f1232. At f1300 the close-up follows the red column. The caption crosses the bulb but leaves the falling level, scale and frost clear. The green dots along the leaf stand out at f1436.
- **relief, years, past** — The bright Sun repeats the opening composition. Earth fits inside the frame on its orbit, and the return to the shopper and plant is easy to recognize.

## Caption width

The gates reported zero hard failures and three CAPWIDE warnings. All three captions fit on one line with visible margins.

| Warning frame | Caption | Stills checked |
| --- | --- | --- |
| f971 | Gravity-র টানও প্রায় | f976 and f1036, below the arrow and watch |
| f1375 | গাছপালা photosynthesis | f1381 and f1436, below the leaf with both ends of the text visible |
| f1596 | Scientist-দের মতে তার | f1602, below the orbit |

APPROVED ab270b042d67017ac698f83a8c3fc01d

## Gates report

# Gates - 13_sun_disappeared_right

**PASS**: 0 hard, 3 warnings, 0 waived

## Warnings

- CAPWIDE cap30 x1 frames 971-971: 21 chars "Gravity-র টানও প্রায়"
- CAPWIDE cap41 x1 frames 1375-1375: 22 chars "গাছপালা photosynthesis"
- CAPWIDE cap47 x1 frames 1596-1596: 21 chars "Scientist-দের মতে তার"

## Notes

- timeline word timings within 0 ms of words.json
