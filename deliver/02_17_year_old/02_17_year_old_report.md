# 02_17_year_old - delivery report

**DELIVERED**: every hard check passed.

- title: আকাশ থেকে পড়েও বেঁচে গেল 17 বছরের মেয়ে | Juliane Koepcke
- length: 59.9333 s, 1798 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2295/2295 packets identical to the voice, decoded PCM identical (md5 e8d565cda93c08dadc1e7720fe5f367a)
- LENGTH PASS: video 59.9333 s vs voice 59.92 s (+0.4 frames)
- SYNC PASS: max 14.7 ms, mean -0.1 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [58, 50, 48], "caption": 228, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 303, "youtube_description_bytes": 562}

## Loudness

- -17.7 LUFS integrated, peak -0.4 dBFS

## QA warnings (27), with frames

- SHIMMER f377 (12.57 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f380 (12.67 s): 151 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f381 (12.70 s): 31 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f384 (12.80 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f385 (12.83 s): 20 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f386 (12.87 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f457 (15.23 s): 30 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f458 (15.27 s): 101 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f459 (15.30 s): 144 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f460 (15.33 s): 40 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f461 (15.37 s): 63 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f462 (15.40 s): 52 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f463 (15.43 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f464 (15.47 s): 18 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f548 (18.27 s): 20 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1082 (36.07 s): 30 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1465 (48.83 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1466 (48.87 s): 13 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1467 (48.90 s): 31 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1468 (48.93 s): 43 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1469 (48.97 s): 56 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1470 (49.00 s): 79 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1737 (57.90 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1738 (57.93 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1743 (58.10 s): 15 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1744 (58.13 s): 84 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1745 (58.17 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review - 02_17_year_old

## Earlier passes
- First pass (md5 84376352...): the father MCU at f1061 used the kit 'babu', which read as a likeness of a real person (rule 7). He was replaced with the generic kit 'aud3'. Approved after that as 56d86505...
- This pass: the set files changed, so all 1798 frames were re-rendered (log 23:41-23:42). Gates: 0 hard. Stills were re-approved. The mux proof passed again.

## This pass (md5 e6ccf9e5...): approved
- Hard checks pass: AUDIO (2295/2295 packets identical, PCM md5 e8d565cd... = voice), LENGTH (+0.4 frames), SYNC (max 14.7 ms, mean -0.1 ms), CAPWORDS, BLACK, FLICKER, STUTTER.
- LOUD: -17.7 LUFS, peak -0.4 dBFS. This is the untouched master voice (rule 1). For information only.
- Sheet (55 captions): every caption is in Bengali script as written, in order, 1-3 words each. English words and digits are unchanged ("24 December 1971", "Peru-র", "plane", "17", "Juliane", "Koepcke", "seat-এ", "3", "Amazon-এর", "Collarbone", "Plane-এ", "92", "biologist"). No face sits in the caption band. The set has no holes and nothing is clipped. Every beat reads at phone size. Everyone is a generic kit cartoon: the girl 'youngwoman', the father 'aud3' (grey hair, glasses, no moustache, so no likeness), and the woodcutters 'man' and 'rancher'.
- SHIMMER warnings: 27 one-frame pixel flips on a still camera, the same frames as the last pass. Nothing is a wall or sign flickering:
  - f377-386 (fall, the 3 KM gauge) and f457-464 (end of fall, into "plane নেই"): rain streaks and cloud faces passing behind the falling seat. The gauge, seat and girl stay steady.
  - f548 (just before the canopy cut at 550) and f1082 (just before the advice cut at 1085): the background settling at the end of a camera move.
  - f1465-1470 (days, by the stream) and f1737-1745 (the closing seat shot): falling rain streaks and moving cloud in the sky.
- Gate warnings accepted at stills: CAPWIDE, EDGE.

APPROVED e6ccf9e58ef689ec482bf81847a10b11

## stills_review.md

# Stills review - 02_17_year_old

Earlier rounds (see git history): the alone and canopy camera fixes, the rescue near-bank trees, and the father recast from 'babu' to the generic 'aud3' after QA found a likeness. This review covers the current sheet (32 frames, md5 b8588fb0...).

## Beats
- storm 6/91: a red "24 DECEMBER 1971" card on the plane in storm clouds, then the plane alone. Clear.
- bolt 188/230: lightning strikes the plane. Clear.
- fall 284/372: the girl strapped in her seat, frightened and then dazed, with clouds below. Her head is in the top half.
- alone 472/508: a small seat alone in an empty, rainy sky. It is small on purpose ("no other plane"), but it reads.
- canopy 556/588: the jungle canopy, then the seat drops onto the treetops. It reads in the mid frame.
- wake 632/667 and hurt 715/770: close shots in the seat. The wink in 770 stands for the swollen eye. It looks a little playful, but it is the kit's only one-eye-closed face. Accepted.
- n92 838/883: a board of 92 dots with "92". Clear.
- fight 940/964: the girl alone in the jungle beside the seats and the stream. She is small, but she is the only figure and she is centred.
- father 1000/1039 and advice 1091/1175: a sepia office with a grey-haired, glasses-wearing generic father (aud3) at his desk, then the river map with an arrow pointing downstream. In 1039 the girl is cut by the right frame edge as the camera pushes in on the father. She is not the subject of that shot. Accepted.
- stream 1271/1311 and days 1364/1415: the girl walking by the stream, tired, with insects and a sweat drop. Her face is at the top of the frame.
- boat 1478/1524: the "DAY 10" sign, the boat and the girl at the river. Clear.
- rescue 1583/1627: the hut, with generic woodcutters finding her. Clear.
- line 1684/1738: the callback, the girl in her seat with her eyes closed. Clear.

## Checks
- No face is in the caption band (0.62-0.76) while a caption shows, in any frame.
- No clipping and no holes in the set. The clouds, jungle and office close every view.
- Everyone is a generic kit cartoon (youngwoman, aud3, man, rancher). No real person's likeness appears; the names appear only in captions.
- Gates: 0 hard failures. I accept these warnings: CAPWIDE caps 30 and 52 (long single phrases that are kept exact), EDGE canopy0 f582 (the seat drops in from the top for 1 frame), and EDGE rescue1 f1658-1676 (the rancher at the right edge during the arc).

APPROVED b8588fb0c70aabc0e439b68716e0e198

## Gates report

# Gates - 02_17_year_old

**PASS**: 0 hard, 13 warnings, 0 waived

## Warnings

- CAPWIDE cap30 x1 frames 1037-1037: 22 chars "একটা কথা শিখিয়েছিলেন:"
- CAPWIDE cap52 x1 frames 1699-1699: 25 chars "একটা মেয়েকে বাঁচিয়েছিল…"
- EDGE canopy0 x1 frames 582-582: youngwoman face cut by the frame edge
- EDGE rescue1 x10 frames 1658-1676: rancher face cut by the frame edge

## Notes

- timeline word timings within 0 ms of words.json
