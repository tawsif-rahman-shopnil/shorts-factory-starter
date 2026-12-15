# QA review - 03_soldier_kept_fighting

Runner checks: PASS, 0 hard failures, 2 warnings.
- AUDIO: 2742/2742 packets identical, PCM md5 matches the voice (rule 1/2 held).
- LENGTH: 2148 frames, +0.0 frames vs voice.
- SYNC: max 14.3 ms, mean 1.0 ms (limit 20).
- LOUD: -17.6 LUFS, peak -0.2 dBFS (the voice untouched, as delivered).

## Contact sheet (63 captions)
- Captions are in Bengali script with English words/digits kept as written ("World War 2", "1945 সালে।", "Japan-এর এক officer।", "Lubang Island-এ", "29 বছর।"), 1-3 words each, in order, centred near 70 % height, kit style.
- No face sits under a caption band at any sheet frame; characters are generic kit cartoons (cap soldier, straw-hat traveller, grey-haired commander). Real people (Hiroo Onoda, Norio Suzuki) appear only as text signs - rule 7 held.
- No holes in the set, no clipping, no black frames. Each beat reads at phone size: dates on red/blue signs, "NEVER SURRENDER" / "WAR IS OVER" signs, TV and moon landing for the 1960s, the 29 YEARS banner at the end.
- Minor note: f581-615 ("War শেষ হল। / প্লেন থেকে leaflet") is a wide of treetops with the plane small at the top; it reads, though weaker than other beats. Not a defect.

## Warnings explained
- SHIMMER f614 (27 px): leaflet-plane shot, frames 612-615 just before the cut at f616 to the soldier close-up. The flip is the plane prop moving across the treetops/sky edge - moving object, not a static wall or sign flicker. Acceptable.
- SHIMMER f1868 (8 px): two-shot of the soldier and commander ("পড়ে শোনালেন।"), frames 1866-1870. The change is the commander's talking mouth and arm gesture - equivalent to a blink. Walls, trees and props are stable. Acceptable.

APPROVED 2dfd36cea3598c5edbff2334a4962e65
