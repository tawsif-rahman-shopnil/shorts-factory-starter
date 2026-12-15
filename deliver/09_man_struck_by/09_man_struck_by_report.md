# 09_man_struck_by - delivery report

**DELIVERED**: every hard check passed.

- title: একজন মানুষের গায়ে সাতবার বাজ! | Roy Sullivan
- length: 80.9667 s, 2429 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 3101/3101 packets identical to the voice, decoded PCM identical (md5 9d30289e481da9603f506c901182177f)
- LENGTH PASS: video 80.9667 s vs voice 80.96 s (+0.2 frames)
- SYNC PASS: max 16.7 ms, mean -0.8 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [45, 51, 45], "caption": 176, "hashtags": 5, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 275, "youtube_description_bytes": 418}

## Loudness

- -17.3 LUFS integrated, peak -0.4 dBFS

## QA warnings (21), with frames

- SHIMMER f163 (5.43 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1045 (34.83 s): 29 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1046 (34.87 s): 30 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1048 (34.93 s): 14 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1372 (45.73 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1373 (45.77 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1374 (45.80 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1375 (45.83 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1388 (46.27 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1389 (46.30 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1395 (46.50 s): 23 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1493 (49.77 s): 22 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1494 (49.80 s): 23 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1495 (49.83 s): 22 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1496 (49.87 s): 18 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1497 (49.90 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1498 (49.93 s): 19 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1499 (49.97 s): 23 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1623 (54.10 s): 54 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1624 (54.13 s): 43 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1625 (54.17 s): 28 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review - 09_man_struck_by

Hard checks all pass: AUDIO (3101/3101 packets identical, PCM md5 matches the voice), LENGTH (2429 frames, +0.2 frame), SYNC (max 16.7 ms), CAPWORDS, BLACK, FLICKER, STUTTER.
LOUD: -17.3 LUFS, peak -0.4 dBFS. This is the untouched master voice. Note only, nothing to fix.

## Sheet (62 captions)
- The captions are Bengali script and in order, 1-3 words each, with English words and digits as written (Roy Sullivan, America-র Shenandoah, National Park-এর, ranger, 1942/1969/1970/1972/1973/1976/1977, watchtower-এ, Guinness World Records, ranger hat, exhibition-এ). They sit centred at about 70 % height.
- Every beat has one clear subject and a year card on each strike (1942 tower, 1969 jeep, 1970 shoulder, 1972 hair, 1973 bucket, 1976, 1977 fishing dock, 7 count, Guinness, ranger hat exhibit, sky with bolt, closing dock).
- No face sits under a caption. I saw no holes in the set and no clipping. Roy Sullivan appears only as a generic kit ranger cartoon and on a plaque, not as a likeness.

## Warnings (SHIMMER) - I checked every frame listed in the report
- f163: ranger's shocked "বাজ পড়েছিল..." pose, a face/expression change. Fine.
- f1045-1048: the 1972 hair strike. The hat flies off and a smoke puff rises. This is intended motion.
- f1372-1375, f1388-1389, f1395: the 1973 strike. A bucket of water is poured over his head, with a smoke puff and water droplet particles. This is intended motion.
- f1493-1499: "মেঘ যেন তাঁর পিছু নিচ্ছে". Rain streaks fall from the cloud above him. This is intended motion.
- f1623-1625: the 1976 strike. A smoke puff appears and the bucket swings in his hand. This is intended motion.
- No wall, sign or board flickers in any of these frames. All the warnings are explained.

APPROVED b9058a8d22815dceab0ec422d260c553

## stills_review.md

# Stills review - 09_man_struck_by

Reviewed the 40-frame sheet, each beat's opening and middle frame, plus extra probe renders of the [ending] bolts (2320, 2340), [hat] (2165), [fishing] (1680, 1770) and the [hook] bolt (30).

## Fixed before approval
- **[ending] sky:** the take was 4 m under the cloud, looking up at -32 deg. The whole frame was dark cloud, and the seven bolts were only faint edges low in the caption band, so it did not read at phone size. The camera now frames the fan centre ([440, 11, -9], radius 7, el -6, fov 56). The cloud base runs across the top and the bolts strike down to the dark land. A first try at radius 10.5 failed the gates' CROP check, so I tightened it. The gates now pass: 0 hard.
- **[hat] scorched ranger hat (hero prop):** it read as a cone with an egg-shaped lump on a plate. I rebuilt `Hat` as a campaign hat: an ink rim, a wide brim, a tapered crown, a band and a pinched four-dent peak. The singe marks are now flat, sunk into the crown and the brim, and there is a small burnt hole in the brim. The same prop flies off his head in [hair].

## Checks
- **Reads at phone size / clear subject:** yes for every beat. Year cards, name tag, AMERICA pin, park sign, counter board, big 7, banner, certificate, hat case and bolts are all large and legible. The [hook] and [tower] shots are wide on purpose (tiny crowd, a distant tower); the bolt in [hook] reads at frame 30.
- **Faces in the caption band (0.62-0.76):** none. Every ranger head sits at about 0.55 of the height or higher. The hook crowd is tiny and sits above the band. In [bucket] mid and [cloud] the bucket sits at the caption line, but it is a prop, not a face.
- **Clipping:** none that matters. The ranger's hair shows beside his face on 3/4 turns ([shoulder] open, [bucket] mid, [cloud] mid); that is the character's back hair, not a mesh poking through. The jeep's RANGER plate and the banner are partly cut by the frame edge in [car] and [hat] mid; both are secondary props.
- **Set holes:** none. Every dome and room is closed in every view.
- **People:** generic kit cartoons only. Roy Sullivan is a generic ranger, with his name only as text (tag, certificate). No likeness of a real person.
- **Gate warnings (carried over):** APPEAR hair0 at frame 1029 (the hat popping off), EDGE foot1 at 608 and EDGE survived0 at 1784-1798 (face at the frame edge during camera travel). These are brief and acceptable.

APPROVED b0f0eb37c89a5fea9208dbbaef83863b

## Gates report

# Gates - 09_man_struck_by

**PASS**: 0 hard, 11 warnings, 0 waived

## Warnings

- APPEAR hair0 x2 frames 1029-1029: rangerh#1 appears in view without a cut
- EDGE foot1 x1 frames 608-608: ranger face cut by the frame edge
- EDGE survived0 x8 frames 1784-1798: ranger face cut by the frame edge

## Notes

- timeline word timings within 0 ms of words.json
