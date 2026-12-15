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
