# 05_miss_unsinkable_woman - delivery report

**DELIVERED**: every hard check passed.

- title: তিন জাহাজ, তিন দুর্ঘটনা, প্রতিবারই ছিলেন তিনি | Violet Jessop
- length: 68.2667 s, 2048 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2614/2614 packets identical to the voice, decoded PCM identical (md5 256d00ffbe503c1a173c03f5e4bf751a)
- LENGTH PASS: video 68.2667 s vs voice 68.24 s (+0.8 frames)
- SYNC PASS: max 16.3 ms, mean -1.1 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [61, 56, 40], "caption": 128, "hashtags": 4, "keywords_own": 14, "keywords_merged": 14, "youtube_tags_chars": 376, "youtube_description_bytes": 425}

## Loudness

- -17.6 LUFS integrated, peak -0.3 dBFS

## QA warnings (19), with frames

- SHIMMER f229 (7.63 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f230 (7.67 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1496 (49.87 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1497 (49.90 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1498 (49.93 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1499 (49.97 s): 14 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1500 (50.00 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1501 (50.03 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1502 (50.07 s): 18 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1503 (50.10 s): 15 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1504 (50.13 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1505 (50.17 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1506 (50.20 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1507 (50.23 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1940 (64.67 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1941 (64.70 s): 32 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1942 (64.73 s): 41 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1943 (64.77 s): 35 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1944 (64.80 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review for 05_miss_unsinkable_woman

Reviewed all 60 caption samples from the finished MP4 and checked the flagged frames against their neighbors. The sheet and MP4 match the hashes in `out/qa.json`.

The captions are legible at phone size and clear of faces. The cast uses generic cartoons. The TITANIC lettering builds from “TI” at f727 to the full name by f743. Boat 16 is readable above the caption at f998. The closing lifebuoy and caption remain separate through f2047.

Both CAPWIDE warnings from gates fit on one centered line with space on either side. I checked “সবচেয়ে বড় দুর্ভাগ্যও” at f101 and “Iceberg-এর সঙ্গে ধাক্কা।” at f744.

## All 19 SHIMMER warnings

I located the flagged pixels on the 90 × 160 analysis frames and checked the corresponding motion in the MP4. Counts below follow frame order within each range.

| Frames | Pixels per frame | What changed |
| --- | --- | --- |
| f229–230 | 12, 10 | Violet strides past the orange door. Her cap and face bob as her arms swing and her feet change position. The door and name sign stay steady. |
| f1496–1501 | 11, 11, 16, 14, 10, 11 | Violet descends from her jump. The changes follow the outlines of her face, raised arms and uniform as she clears the boat. |
| f1502–1507 | 18, 15, 10, 16, 12, 9 | Her feet enter the water and the splash rises across her uniform and face. The changes move down with her head and arms as she submerges. The boat and ship remain steady. |
| f1940–1944 | 10, 32, 41, 35, 7 | Violet lowers both arms after serving tea. The largest change at f1942 follows her forearms and hands. The calendar advances once from FEB to MAR at f1941 and holds. |

These warnings come from continuous character motion. I found no flicker in the set, signs or captions.

## Technical checks

All hard checks passed. The 1080 × 1920 H.264 yuv420p video runs at 30 fps for 2,048 frames and ends 0.8 frames after the voice. The sole audio stream matches all 2,614 source packets and the decoded PCM hash. Maximum caption timing error was 16.3 ms. Loudness was −17.6 LUFS with a −0.3 dBFS peak. No LOUD warning was raised.

APPROVED 828ed49107a3f0a704cd0802a9e7a9b9

## stills_review.md

# Stills review for 05_miss_unsinkable_woman

Reviewed all 50 opening and midpoint stills across 25 beats at phone size. Each beat has a clear subject. Faces stay above the caption band, and the sampled shots show no clipped subjects, cut-off labels or gaps in the sets. The cast uses generic kit cartoons. The name Violet Jessop appears as text, with no portrait or recognizable likeness.

- The three passengers fit in the opening boat shots at frames 6 and 83. During the push-in at 107 the side passengers move out of frame as the camera settles on the stewardess. Her face stays fully visible.
- The year cards separate the voyages. The ship names fit their close-ups at 342, 486, 743 and 1272. The grey silhouette and smoke remain distinct in the haze at 1112 and 1132.
- The iceberg, debris and 1,500+ card read clearly. The painted 16 sits above the caption at 999. Both faces are clear beside the boat at 1609 and 1628.
- The three labeled models fit together at 1714. The suitcase and changing calendar lead to the closing lifebuoy. At 2005, 2026 and 2047 all letters of MISS UNSINKABLE are separate and clear of the caption.

The gates report shows zero hard failures and two CAPWIDE warnings. Both captions fit on one line with space on each side.

- Frame 101, caption 3, “সবচেয়ে বড় দুর্ভাগ্যও” was checked in the same caption at frame 107.
- Frame 744, caption 22, “Iceberg-এর সঙ্গে ধাক্কা।” was checked at frames 744, 750 and 795.

APPROVED 32cecd437833667be48dfd463d4de20d

## Gates report

# Gates - 05_miss_unsinkable_woman

**PASS**: 0 hard, 2 warnings, 0 waived

## Warnings

- CAPWIDE cap22 x1 frames 744-744: 24 chars "Iceberg-এর সঙ্গে ধাক্কা।"
- CAPWIDE cap3 x1 frames 101-101: 22 chars "সবচেয়ে বড় দুর্ভাগ্যও"

## Notes

- timeline word timings within 0 ms of words.json
