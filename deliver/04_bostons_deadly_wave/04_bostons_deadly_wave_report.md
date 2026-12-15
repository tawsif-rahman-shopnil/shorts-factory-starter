# 04_bostons_deadly_wave - delivery report

**DELIVERED**: every hard check passed.

- title: বোস্টনের রাস্তায় সিরাপের সুনামি এল কীভাবে?
- length: 73.3667 s, 2201 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2810/2810 packets identical to the voice, decoded PCM identical (md5 f5cec06d8d0ffa787c63221074e0a40e)
- LENGTH PASS: video 73.3667 s vs voice 73.36 s (+0.2 frames)
- SYNC PASS: max 13.3 ms, mean -0.5 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [43, 34, 39], "caption": 148, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 302, "youtube_description_bytes": 485}

## Loudness

- -17.1 LUFS integrated, peak -0.4 dBFS

## QA warnings (13), with frames

- SHIMMER f1447 (48.23 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1838 (61.27 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1839 (61.30 s): 33 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1840 (61.33 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1844 (61.47 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1845 (61.50 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1860 (62.00 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1862 (62.07 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f2045 (68.17 s): 20 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f2046 (68.20 s): 23 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f2047 (68.23 s): 24 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f2048 (68.27 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f2049 (68.30 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review for 04_bostons_deadly_wave

Reviewed all 57 caption samples against the script. The wave, tank rupture, trapped worker, viscosity comparison and investigation read clearly at phone size. The captions stay centered and clear of faces. The cast uses generic cartoons. I saw no unintended clipping or gaps in the set.

The MP4 and sheet match the hashes in `out/qa.json`. All seven hard checks passed. The 1080×1920 H.264 yuv420p video runs at 30 fps for 2,201 frames and ends 0.2 frames after the voice. The single audio stream matches the original in all 2,810 packets and decoded PCM. Maximum caption timing error was 13.3 ms. Loudness was −17.1 LUFS with a −0.4 dBFS peak.

## Review of all 13 SHIMMER warnings

I checked each flagged frame against its neighbors in the MP4. Counts refer to pixels in the 90×160 analysis image.

| Frames and pixel counts | What moved |
| --- | --- |
| f1447 (10) | The trapped worker rocks as he strains. The changes follow his face, shoulders and overall seams while the storefront stays steady. |
| f1838 (12), f1839 (33), f1840 (9) | The red “NOT TESTED” stamp rapidly grows over the checklist. Its lettering and lower border sweep across the paper. |
| f1844 (12), f1845 (17) | The stamp shrinks back to its resting size. The checklist and desk remain stable throughout the bounce. |
| f1860 (8), f1862 (7) | The walkers bob and swing their arms. The changes follow the hat brims, faces and the nearer walker's arm. The buildings stay steady. |
| f2045 (20), f2046 (23), f2047 (24), f2048 (17), f2049 (7) | The large orange scent curl rises out of the top of the frame while narrower curls pass the window on the right. The bank lettering stays steady behind them. |

All 13 warnings correspond to intentional motion. No scene changes were needed.

## Caption width warnings from gates

- CAPWIDE f859, cap22, “Molasses-এর একটা বাদামি” fits on one line with space on both sides at f859 and f885.
- CAPWIDE f2052, cap54, “সবচেয়ে মিষ্টি জিনিসটাই…” fits on one line with the ellipsis fully visible at f2052 and f2085.

APPROVED 6bfb06222ca1812bab9f199c81f45da1

## stills_review.md

# Stills Review - 04_bostons_deadly_wave

Gates: PASS (0 hard, 2 CAPWIDE caption-length warnings only).

## Beat-by-beat check (stills_sheet.jpg + full-res stills)

- **hook** (f6, f85): Wide street with "1919" card and tank; dark glossy brown molasses wave towers over the street. Clear at phone size, no clipping.
- **syrup** (f176, f237): Ladle lifting thick dark molasses from barrel in warm studio light. Clear subject, no caption overlap.
- **place** (f311, f355): "15 JANUARY" and "BOSTON, AMERICA" cards cleanly framed above `woman` and `magee` walking on the near sidewalk and the cart horse on the right; no edge clipping, no face in caption band.
- **tank** (f412, f490): Giant riveted steel tank with tiny `shopper` and `preacher` for scale; cutaway panels open cleanly onto recessed dark molasses interior with no floating rivets.
- **bang** (f580, f628): Noon clock, "THE BOSTON POST" storefront, and three pedestrians freezing/turning toward the tank; crisp and well above caption band.
- **burst** (f688, f770): 3/4 seam close-up showing rivets popping outward with white smoke puffs and dark molasses spurting from the holes before the tank splits open.
- **wave** (f865, f922): 3/4 street angle of the curling dark-brown molasses wall with glossy highlights and crest droplets surging down the street.
- **speed** (f992, f1066): 3/4 front-side tracking shot of `youngman` sprinting down the street with the curling brown wave looming right behind him.
- **buildings / rail** (f1153, f1196): `buildings` frames the wooden house tipping into the flood without tank occlusion; `rail` cuts cleanly to the sagging elevated railway span.
- **trapped** (f1252, f1292): Worker (`man`) and cart horse stuck waist-deep in the dark brown flood, torso and arms clearly visible above the surface and above the caption band.
- **sticky** (f1345, f1384): Split comparison of fast-pouring `WATER` vs slow-oozing `MOLASSES` on the studio table; crisp labels.
- **stuck** (f1436, f1476): Closer waist-deep shot of the worker straining with both arms in the molasses flood, face clear in the upper third.
- **toll** (f1528, f1583): Ruined street with "21" card, `aud2` nurse and `shopper2` hurt man cleanly separated beside the stretcher, well above the caption band.
- **probe** (f1651, f1709): Inspector (`boss`) in office beside the "TANK / THIN" drawing with red crack under the magnifying glass.
- **untested** (f1779, f1814): High-contrast clipboard checklist ("CHECK / WALLS / RIVETS / TEST") clearly readable without highlight washout.
- **smell** (f1861, f1899): Warm golden summer street with the tank gone and walkers passing by cleanly.
- **today** (f1950, f1998): `youngwoman` in green dress stopping to sniff with closed eyes, face well above caption band.
- **ending** (f2058, f2126): Curved tank rim, torn opening below, and glossy molasses drop falling cleanly before the final pullback.

All characters are generic kit cartoons; set has no holes; no faces sit under the caption band; no clipping.

APPROVED c2b7d05e323e55f66ddb7cbab373bf87

## Gates report

# Gates - 04_bostons_deadly_wave

**PASS**: 0 hard, 2 warnings, 0 waived

## Warnings

- CAPWIDE cap22 x1 frames 859-859: 23 chars "Molasses-এর একটা বাদামি"
- CAPWIDE cap54 x1 frames 2052-2052: 24 chars "সবচেয়ে মিষ্টি জিনিসটাই…"

## Notes

- timeline word timings within 0 ms of words.json
