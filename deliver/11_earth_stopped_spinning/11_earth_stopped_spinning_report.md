# 11_earth_stopped_spinning - delivery report

**DELIVERED**: every hard check passed.

- title: পৃথিবী এক সেকেন্ডের জন্য ঘোরা বন্ধ করলে কী হবে?
- length: 61.7 s, 1851 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2363/2363 packets identical to the voice, decoded PCM identical (md5 b86f107062dd8404922732cc6c924be3)
- LENGTH PASS: video 61.7 s vs voice 61.68 s (+0.6 frames)
- SYNC PASS: max 13.3 ms, mean -0.3 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [47, 47, 45], "caption": 113, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 399, "youtube_description_bytes": 384}

## Loudness

- -16.6 LUFS integrated, peak -0.3 dBFS

## QA warnings (3), with frames

- SHIMMER f373 (12.43 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f374 (12.47 s): 14 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f375 (12.50 s): 20 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review for 11_earth_stopped_spinning

Reviewed all 52 caption samples against the script and checked the flagged frames in the final MP4. The tea table, spinning globe, stopwatch, street, storm and wave are easy to follow at phone size. The two cartoon faces stay clear of the captions. The Bengali text, English words and numbers remain legible and in order.

All hard checks passed. The 1080 × 1920 H.264 yuv420p master runs at 30 fps for 1,851 frames and ends 0.6 frames after the voice. The single audio stream matches all 2,363 source packets and the decoded PCM checksum. Maximum caption timing error was 13.3 ms. There were no black frames, flicker or stutter failures.

## SHIMMER warnings

I compared frames 372–376 and located the flagged pixels on the 90 × 160 analysis grid. The globe turns smoothly beneath the caption “surface চলে ঘণ্টায়”. Thin dark outlines and their bright borders move across the same pixels in successive frames. The caption and star field remain steady.

| Frame | Pixels | Finding |
| --- | ---: | --- |
| 373 | 11 | The outlines along eastern Africa, Arabia and Madagascar shift right with the globe. |
| 374 | 14 | The same motion carries the northern and eastern coastlines and the island edge into adjacent pixels. |
| 375 | 20 | The moving coastline and island account for most changes. A few more follow the house window and base as the house moves right. |

The changes follow visible motion. No fixed surface flashes or breaks up. No story correction is needed.

## CAPWIDE warnings from the gates

I checked all three flagged frames in the MP4. Each caption fits on one line.

- **f34, caption 1** — “ঘণ্টায় 1,600 কিলোমিটারেরও” leaves about 5% on each side and sits below the tea table.
- **f1090, caption 32** — “যা যেকোনো ঘূর্ণিঝড়ের” fits over open water below the spiral.
- **f1771, caption 50** — “হাজার কিলোমিটারের বেশি” stays inside both edges and well below the two faces.

APPROVED 821ef457d5ea8291eba2ce22579af24b

## stills_review.md

# Stills review for job 11

Reviewed the opening and middle of all 15 beats at phone size. All 30 stills pass.

- The level tea and the woman stay easy to pick out as the street comes into view above Earth. The polar pins, gold equator and pointer make the change in scale easy to follow.
- The stopwatch and the house on the curve set up the stop. The yellow curb stripe makes the woman's displacement clear. Even in the widest street view at frame 909, the woman, house, car and tree have separate silhouettes.
- The gold leaf stands out against the buildings, the spiral against the ocean and the white crest beside the lighthouse. The dial fills the close-up at frame 1314. The pullback at 1374 shows the whole tilted house and wave.
- The intact house, the friend's expression and the return to the tea table make the ending clear. Both people are generic kit cartoons. All faces stay above the 62–76% caption band.

No unintended clipping, foreground obstruction or gaps in the street, coast or space backgrounds were visible. The close-ups crop secondary scenery while keeping the main subject clear.

## Caption width warnings

The gates reported zero hard failures and three CAPWIDE warnings. I checked each caption in its corresponding 540 × 960 still.

| Caption | Flagged frame | Still checked | Finding |
| --- | ---: | ---: | --- |
| 1 | 34 | 79 | The longest line fits with about 5% space on each side, well below the street. |
| 32 | 1090 | 1096 | The line sits over open blue water below the spiral with ample side margins. |
| 50 | 1771 | 1778 | The full line fits across the globe, clear of both characters. |

APPROVED 51f8b19f560b8a2d61b1e71601905dd8

## Gates report

# Gates - 11_earth_stopped_spinning

**PASS**: 0 hard, 3 warnings, 0 waived

## Warnings

- CAPWIDE cap1 x1 frames 34-34: 26 chars "ঘণ্টায় 1,600 কিলোমিটারেরও"
- CAPWIDE cap32 x1 frames 1090-1090: 21 chars "যা যেকোনো ঘূর্ণিঝড়ের"
- CAPWIDE cap50 x1 frames 1771-1771: 22 chars "হাজার কিলোমিটারের বেশি"

## Notes

- timeline word timings within 0 ms of words.json
