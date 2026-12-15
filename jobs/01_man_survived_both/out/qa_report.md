# QA - 01_man_survived_both

**PASS**: 0 hard, 12 warnings

- AUDIO: 2657/2657 packets identical, decoded PCM md5 ff74b2f6f2bb3a8ecb3e204735e02e8c (same as the voice)
- LENGTH: 2083 frames, video 69.4333 s vs voice 69.407313 s (+0.781 frames)
- SYNC: max 16.7 ms, mean -0.7 ms (limit 20)
- LOUD: -28.2 LUFS, peak -6.5 dBFS


## Warnings

- SHIMMER f255: 41 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1116: 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1117: 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1121: 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1122: 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1123: 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1171: 20 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1926: 36 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1927: 37 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1928: 26 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1929: 19 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- LOUD f0: voice at -28.2 LUFS (below -20); set "loud_copy": true in job.json for a gain-only copy
