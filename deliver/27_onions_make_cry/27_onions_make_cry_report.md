# 27_onions_make_cry - delivery report

**DELIVERED**: every hard check passed.

- title: পেঁয়াজ কাটলেই চোখে জল আসে কেন?
- length: 51.8667 s, 1556 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 1986/1986 packets identical to the voice, decoded PCM identical (md5 ceb32e49e02ca3d00e091f799eae3af9)
- LENGTH PASS: video 51.8667 s vs voice 51.84 s (+0.8 frames)
- SYNC PASS: max 13.3 ms, mean 1.7 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [31, 45, 50], "caption": 124, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 358, "youtube_description_bytes": 423}

## Loudness

- -17.3 LUFS integrated, peak -0.3 dBFS

## QA warnings (15), with frames

- SHIMMER f290 (9.67 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f458 (15.27 s): 18 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f459 (15.30 s): 15 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f460 (15.33 s): 28 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f461 (15.37 s): 26 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f462 (15.40 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f526 (17.53 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f527 (17.57 s): 13 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f549 (18.30 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f550 (18.33 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f555 (18.50 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1179 (39.30 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1297 (43.23 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1298 (43.27 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1299 (43.30 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review for 27_onions_make_cry

Reviewed all 53 caption frames on the sheet and compared the 15 SHIMMER warnings with adjacent frames from the master. The MP4 and sheet hashes match `out/qa.json`. All hard checks passed.

The 122 script words appear in order, one to three per caption. The Bengali and English text stays legible and clear of the cook’s face. The cell reaction, the tear, the fridge and the final white towel read clearly at phone size. The cook is a generic cartoon. I saw no unintended clipping or gaps in the set.

The master is 1080×1920 H.264 yuv420p at 30 fps with one MP3 stream. All 1,986 voice packets and the decoded PCM match the original. The video ends 0.8 frame after the voice. Maximum caption offset is 13.3 ms, within the 20 ms limit. Loudness is −17.3 LUFS with a −0.3 dBFS peak.

## SHIMMER review

Pixel counts follow frame order on the 90×160 analysis grid.

| Frames | Pixels | What changed |
| --- | --- | --- |
| f290 | 6 | The teal enzyme drifts and turns beside the amber bead. The changes follow their outlines while the partition stays intact. |
| f458, f459, f460, f461, f462 | 18, 15, 28, 26, 7 | Two thin gold rings expand and fade above and below the joined pair. Their arcs pass through successive pixels as the glow fades. |
| f526, f527 | 12, 13 | The star fades into a widening ring around the next pair. The bright edge moves outward across both shapes. |
| f549, f550 | 12, 8 | As the camera tracks up to the last pair, the torn pink edges slide down together and the two shapes close the gap. The wall outlines move continuously across the neighboring frames. |
| f555 | 8 | The contact star fades over the joined pair as the camera continues upward. The pointed cell edges keep moving in the same direction. |
| f1179 | 6 | The white glove, arm and cuff pull right from beneath the onion. The shelf stays steady. |
| f1297, f1298, f1299 | 11, 11, 6 | The blade rises as the onion rings give way to the cell inset. The outlines and highlights move smoothly through the reveal. |

The flagged changes follow the motion and effects. I saw no flicker on stationary surfaces or captions.

## CAPWIDE checks

- At f594, “syn-propanethial-S-oxide।” wraps cleanly after “S-” and both lines fit.
- At f1157, “কিছুক্ষণ fridge-এ রাখুন।” fits on one line with space on both sides.

APPROVED bfd4c33fd9a6a40428f799c64a7c8a76

## stills_review.md

# Job 27 stills review

Reviewed the opening and midpoint of all 13 beats at phone size on the 26-frame sheet. All passed.

| Beats | What reads on screen |
| --- | --- |
| hook | The smile holds as a blue tear appears beside the purple onion at f53. |
| inside, apart | The onion rings lead into the cell view. Amber beads and teal crescents are easy to distinguish on opposite sides of the wall at f297. |
| split, chain | The jagged opening at f409 brings the two shapes together. The bright ripple at f528 singles out the reacting pair above the caption. |
| vapor, sting, rinse | The mint curl stands out against the dark shelf, reaches the eye at f744 and gives way to a blue tear at f866. The whole face stays visible. |
| defense | The nicked bulb and beetle stand out against the soil inside the blue tear outline at f1008. |
| chill, slice | The hand carries the whole bulb toward the open fridge. The short curl at f1208 and the blade over the rings at f1273 are distinct against the kitchen wall. |
| recall, surrender | The opening composition returns. The tearful smile and raised white cloth remain clear in the wide shot at f1495. |

The cook and beetle are generic cartoons. No face enters the 62–76% caption band. Close-ups crop peripheral rings and cells while keeping the main action intact. No unintended clipping or gaps in the kitchen, cell layer or garden are visible.

## Caption width

The gates reported zero hard failures and two CAPWIDE warnings. Both captions have clear side margins.

- **f594 · caption 22** — At f635, “syn-propanethial-S-oxide।” wraps after “S-” onto a second line below the onion.
- **f1157 · caption 40** — In the additional fridge probes at f1176 and f1201, “কিছুক্ষণ fridge-এ রাখুন।” fits on one line below the hand and shelf. The wider view briefly shows the hand and cuff alone as a cartoon insert.

APPROVED 2998e8485d2e0db0129fe982d2a293c3

## Gates report

# Gates - 27_onions_make_cry

**PASS**: 0 hard, 2 warnings, 0 waived

## Warnings

- CAPWIDE cap22 x1 frames 594-594: 25 chars "syn-propanethial-S-oxide।"
- CAPWIDE cap40 x1 frames 1157-1157: 24 chars "কিছুক্ষণ fridge-এ রাখুন।"

## Notes

- timeline word timings within 0 ms of words.json
