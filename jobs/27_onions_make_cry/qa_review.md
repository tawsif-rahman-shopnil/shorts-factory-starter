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
