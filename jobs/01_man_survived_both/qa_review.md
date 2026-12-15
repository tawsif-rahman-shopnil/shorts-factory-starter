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
