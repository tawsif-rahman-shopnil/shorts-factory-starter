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
