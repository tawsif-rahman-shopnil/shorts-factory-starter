# QA review — 23_cant_tickle_yourself

Reviewed all 51 caption panels. The opening hand motion and straight face read clearly at phone size. The teal marker connects the brain model to the spot on the vest. The gap between the lever movement and the robot's delayed touch is visible, and the final close-up holds the surprised grin. The three characters are generic cartoons. Faces stay clear of the captions, and I saw no unintended clipping or gaps in either set.

All 116 script words appear in order, including the English words and Bengali suffixes. Each caption contains one to three words. The maximum timing error was 15.3 ms against the 20 ms limit.

The master is 1080 × 1920 H.264 yuv420p at 30 fps. Its 1,668 frames end with the voice at 55.6 seconds. The single audio stream matches all 2,130 source packets and the decoded PCM checksum. Loudness was −17.8 LUFS with a −0.5 dBFS peak. All hard checks passed.

## All 40 SHIMMER warnings

I reproduced the flagged pixels on the 90 × 160 analysis grid and compared each frame with its neighbors in the MP4. Counts below follow the listed frames in order.

| Frames | Pixels per frame | What changed |
| --- | --- | --- |
| f1193–f1195, f1197–f1202, f1204 | 6, 6, 9, 8, 9, 8, 8, 7, 12, 8 | The yellow pad and blue pivot move left as the red lever swings and the teal ring contracts. The changing pixels follow those outlines. |
| f1218–f1228 | 7, 11, 8, 12, 13, 12, 11, 13, 10, 8, 6 | The pad and pivot travel back to the right. The hand returns with the lever while the small coral ring fades. |
| f1245–f1248, f1250–f1252 | 8, 13, 7, 14, 8, 9, 8 | The second synchronized stroke repeats the inward motion of the pad, pivot and lever as the teal ring closes. |
| f1514–f1524 | 6, 6, 8, 19, 25, 24, 19, 30, 39, 46, 41 | After the delayed touch, the pad retracts and two coral rings expand across the vest. Their bright and dark edges cross the same pixels in quick succession, peaking at f1523. |
| f1632 | 11 | The man's eyes widen and his mouth opens as his friend touches his side. The new expression holds through the following frames as his head lifts. |

The pegboard, bench and room surfaces remain stable. All flags follow intentional motion, with no visible background flicker or caption interference.

APPROVED 567bae2299e6aec1edd2bca0cc5dd79f
