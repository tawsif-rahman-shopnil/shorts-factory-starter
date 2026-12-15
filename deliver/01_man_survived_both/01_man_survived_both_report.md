# 01_man_survived_both - delivery report

**DELIVERED**: every hard check passed.

- title: দুটো atomic bomb থেকেই বেঁচে ফিরলেন এক মানুষ | Tsutomu Yamaguchi
- length: 69.4333 s, 2083 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2657/2657 packets identical to the voice, decoded PCM identical (md5 ff74b2f6f2bb3a8ecb3e204735e02e8c)
- LENGTH PASS: video 69.4333 s vs voice 69.407313 s (+0.781 frames)
- SYNC PASS: max 16.7 ms, mean -0.7 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [64, 51, 56], "caption": 227, "hashtags": 5, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 267, "youtube_description_bytes": 585}

## Loudness

- -28.2 LUFS integrated, peak -6.5 dBFS - below -20 LUFS: quiet; a louder ElevenLabs export, or "loud_copy": true, fixes it

## QA warnings (12), with frames

- SHIMMER f255 (8.50 s): 41 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1116 (37.20 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1117 (37.23 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1121 (37.37 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1122 (37.40 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1123 (37.43 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1171 (39.03 s): 20 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1926 (64.20 s): 36 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1927 (64.23 s): 37 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1928 (64.27 s): 26 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1929 (64.30 s): 19 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- LOUD f0 (0.00 s): voice at -28.2 LUFS (below -20); set "loud_copy": true in job.json for a gain-only copy

## qa_review.md

# QA review - 01_man_survived_both

Hard checks: all pass (AUDIO 2657/2657 packets identical and same PCM md5 as the voice; LENGTH +0.78 frames; SYNC max 16.7 ms; CAPWORDS, BLACK, FLICKER, STUTTER clean).

## Sheet (58 captions)
- Captions are in Bengali script, 1-3 words, in order; English words and digits (Tsutomu Yamaguchi, engineer, flash, blast, train, bomb, Nagasaki, 2009, Japan officially, nuclear weapons, 93) stay as written. Style matches the kit, centred near 70 % height.
- Every beat reads at phone size with one clear subject: calendars (6 Aug / 9 Aug 1945, 2009), Hiroshima station, shipyard office, clock, flash, 3 KM distance path, burns, train, Nagasaki sign, office with boss, second cloud, official record, 93 YEARS sign, nuclear weapons podium, ending field.
- Frame 1746 shows "89 YEARS": the sign counts up. Frames 1760-1780 show it lands on 93 while "তিনি 93 বছর / পর্যন্ত বেঁচেছিলেন" plays, so it matches the script.
- No faces under captions in the frames I checked. No clipping or holes in the set. All characters are generic kit cartoons, with no likeness of a real person.

## Warnings (all checked frame by frame)
- SHIMMER f255: the character blinks or winks (eyes closed, then open). This is a blink, so it is fine.
- SHIMMER f1116, f1117, f1121, f1122, f1123: Yamaguchi's raised arms sway and he blinks during "মুছে দিল।". The background is steady, so this is character motion and not a flicker.
- SHIMMER f1171: the boss turns his head or eyes on "\"একটা bomb?". This is character motion. The desk and wall are steady.
- SHIMMER f1926, f1927, f1928, f1929: the old Yamaguchi shifts his head and eyes in the field during "দু'বার মৃত্যু তাঁর". The sky, hills and grass are steady, so this is fine.
- LOUD f0: the voice is -28.2 LUFS (peak -6.5 dBFS). This is the master voice as delivered, and by rule 1 it is never normalised. The person can set `"loud_copy": true` in job.json for a separate gain-only copy, but that is their decision.

APPROVED 350e267dbdbde9b5f22377734a8c8af9

## stills_review.md

# Stills review - 01_man_survived_both

42 frames (each beat's opening and middle), story 03_yamaguchi. Gates: 0 hard, 69 warnings.

- Every beat reads at phone size. The date, the place and the man are all set within the first 4 s (calendar, HIROSHIMA board, the walk to the shipyard).
- Fixed in this review: "office" (966). The pull-back from the 9 AUGUST calendar swept his bandaged head along the left edge and through the caption band (face under "ব্যান্ডেজে মোড়া Yamaguchi", and cut by the frame edge). It is now a cut on the beat frame (`R.office`, new take `officems`) to a static MS of Yamaguchi and the boss. Both faces sit well above the band. Still in place from the earlier review: "second" looks through the right pane, so the cloud is clear.
- Noted and accepted:
  - 122: "Tsutomu Yamaguchi নামে" wraps to two lines (CAPWIDE). The wrap is below his face.
  - 692/812/857: small figure in the train window. The train and the window are the subject, and he reads by his white bandage.
  - 888: the push to NAGASAKI is mid-move. The board completes after the push, and yamab's edge crop at 896-902 is an EDGE warning only.
  - 494: his head is at the bottom of the frame, below the caption band, while the red 3 KM arc is the subject.
- No faces under the caption band, no clipping of hero props, no holes in the set.
- All characters are generic kit cartoons (yamaguchi/yamab/yamaold, boss, official, townspeople). No public figure is shown.

APPROVED fcfd40e96a89a2922808b6110c3c7a12

## Gates report

# Gates - 01_man_survived_both

**PASS**: 0 hard, 69 warnings, 0 waived

## Warnings

- CAPWIDE cap10 x1 frames 441-441: 21 chars "Yamaguchi ছিলেন blast"
- CAPWIDE cap2 x1 frames 116-116: 22 chars "Tsutomu Yamaguchi নামে"
- CAPWIDE cap25 x1 frames 960-960: 26 chars "ব্যান্ডেজে মোড়া Yamaguchi"
- CAPWIDE cap26 x1 frames 1007-1007: 21 chars "তাঁর boss-কে বলছিলেন,"
- CAPWIDE cap39 x1 frames 1417-1417: 21 chars "দ্বিতীয় atomic bomb।"
- EDGE naga1 x4 frames 896-902: yamab face cut by the frame edge
- FEET dist0 x12 frames 442-464: yamaguchi feet out (-0.00,-1.20)
- FEET distwide0 x41 frames 466-546: yamaguchi feet out (0.01,-1.32)
- FEET flash2 x5 frames 432-440: yamaguchi feet out (-0.01,-1.20)
- PUFFLINT japan.tsx:465 x1 frames 0-0: a recycled particle scales with its cycle phase without the particles registry
- SNAPMISS audience x1 frames 1808-1808: take 'audience' starts at 60.250 s, -50 ms from beat 'peace' (60.3 s): it does not snap to the beat frame

## Notes

- timeline word timings within 47 ms of words.json
