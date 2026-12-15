# 30_stomach_growls_even - delivery report

**DELIVERED**: every hard check passed.

- title: খাওয়ার পরও পেট ডাকে কেন?
- length: 57.2 s, 1716 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2191/2191 packets identical to the voice, decoded PCM identical (md5 80f92f32941c59f8772b887da9aaf0c1)
- LENGTH PASS: video 57.2 s vs voice 57.2 s (+0.0 frames)
- SYNC PASS: max 13.7 ms, mean 0.7 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [25, 44, 31], "caption": 106, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 299, "youtube_description_bytes": 376}

## Loudness

- -17.5 LUFS integrated, peak -0.3 dBFS

## QA warnings (28), with frames

- SHIMMER f82 (2.73 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f204 (6.80 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f266 (8.87 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f267 (8.90 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f269 (8.97 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f309 (10.30 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1294 (43.13 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1295 (43.17 s): 25 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1296 (43.20 s): 28 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1297 (43.23 s): 24 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1298 (43.27 s): 18 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1299 (43.30 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1300 (43.33 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1301 (43.37 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1302 (43.40 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1303 (43.43 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1304 (43.47 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1305 (43.50 s): 21 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1306 (43.53 s): 22 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1307 (43.57 s): 24 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1308 (43.60 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1309 (43.63 s): 13 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1310 (43.67 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1312 (43.73 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1313 (43.77 s): 13 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1314 (43.80 s): 18 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1701 (56.70 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1705 (56.83 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# Job 30 QA review

Reviewed all 48 caption samples against the script. The gold arcs at the presenter’s waist introduce the growl, the cutaway shows the squeeze and the contrast between the empty and full channel, and her smile lands on the closing line. Both figures are generic cartoons. Faces stay clear of the captions, and the sampled frames show no clipped text or gaps in the sets.

All seven hard checks passed. The 1080 × 1920 H.264 yuv420p master runs at 30 fps for 1,716 frames (57.2 s), ending exactly with the voice. Its single audio stream matches all 2,191 voice packets and the decoded PCM. All 123 words appear in order in groups of 1–3, with a maximum timing error of 13.7 ms. No black frames, flicker, stutter or loudness warning.

## SHIMMER review

Compared each of the 28 flagged frames with both neighbors in the MP4 and located the changed pixels on the 90 × 160 QA grid.

| Frames | What changed |
| --- | --- |
| f82 | The colleague looks up as the presenter looks down. The changes follow their eyes and the expanding gold arcs beside her arm. The desk and window stay steady. |
| f204 | As the presenter lowers her head, the outline, eyes and narrow cream sari border shift together. The green wall stays steady. |
| f266–f267, f269 | The moving pinch pushes the amber crumb up and right. The thin highlights and outlines on both coral bands move with the contraction. |
| f309 | The pinch relaxes behind the crumb. The highlighted edges of the upper and lower bands move apart smoothly through f310. |
| f1294–f1301 | The gold echo and its two fainter trails descend and turn at the lower edge of the channel. The largest change, 28 pixels at f1296, follows the arcs. |
| f1302–f1310 | The same arcs travel upward and rotate at the upper edge. The surrounding tube stays stable. |
| f1312–f1314 | The trailing arcs follow the turn as the leading pair heads down again. The marks stay inside the channel and clear of the caption change. |
| f1701, f1705 | Small head movements during the last word shift the hair, eyes, face outline and neckline. The mouth closes into a smile at f1706. The room stays steady. |

These changes follow the animation. No persistent surface flicker or caption instability was visible.

## Caption width

Rechecked the three CAPWIDE notices at full width. Caption 27 (f970–f997), 31 (f1121–f1153) and 35 (f1270–f1313) each fit on one line with clear margins on both sides at f984, f1137 and f1292 respectively.

APPROVED bf728d0d5816f9e9d01330f75726a8f8

## stills_review.md

# Job 30 stills review

Reviewed all 28 opening and midpoint stills at 270 × 480. All 14 beats read at phone size.

- **hush, blush** — The desk separates the seated colleague from the presenter. Her blush and sideways glance are easy to read in close-up.
- **clean, wall, push, pinch** — The full stomach establishes the bend. The lone crumb, contracting coral wall, blue liquid and pale bubble stay distinct. The bubble changes shape clearly at the narrowing.
- **name, empty, wave, sweep** — Gold arcs stand out above the bend. The empty stomach, deep squeeze and group of amber crumbs and violet rods are easy to distinguish. The tracking view brings the rods fully into frame by 1138.
- **echo, fed** — The bare channel and the same bend packed with food make the change clear. The small gold arcs remain visible among the pieces at 1430.
- **returnroom, reply** — The faint waist ripple and familiar desk connect the cutaway to the meeting. The presenter's smile at 1660 reads clearly against her earlier worried expression at 161.

Both people are generic kit cartoons. Their full heads stay above the 62–76% caption band. The close-ups crop the lower body and follow the tube beyond the frame edges as intended. No focal subject is clipped, and neither set shows gaps or exposed edges.

The gates reported zero hard failures and three CAPWIDE warnings. Caption 27 (frames 970–997), caption 31 (1121–1153) and caption 35 (1270–1313) each fit on one line with visible side margins in the corresponding stills at 976, 1138 and 1279. All three sit on clear teal below the action.

APPROVED 66dc84ee7214df33cdec0fdeeab76b82

## Gates report

# Gates - 30_stomach_growls_even

**PASS**: 0 hard, 3 warnings, 0 waived

## Warnings

- CAPWIDE cap27 x1 frames 970-970: 22 chars "অন্ত্রে একটা শক্তিশালী"
- CAPWIDE cap31 x1 frames 1121-1121: 21 chars "ব্যাকটেরিয়া ঝেঁটিয়ে"
- CAPWIDE cap35 x1 frames 1270-1270: 23 chars "তাই আওয়াজটা প্রতিধ্বনি"

## Notes

- timeline word timings within 0 ms of words.json
