# QA review for 14_india_got_no

Reviewed all 54 caption samples and compared each of the 62 SHIMMER frames with its immediate neighbors in the MP4. The dry June opening, rainfall chart, failed planting, power and water shortages, rising prices and final bowl of rice read clearly at phone size. The cast is generic. Captions stay clear of faces.

At f224 the caption touches the lower edge of the chart’s MONSOON label. Both remain readable. The fraction and months are clear, and f315 shows the complete chart above the caption.

## Checks

All hard checks passed. The 1080×1920 H.264 yuv420p video runs at 30 fps for 1,906 frames, ending 0.4 frame after the voice. The single MP3 stream matches all 2,433 voice packets and the decoded PCM checksum. Loudness was −17.0 LUFS with a −0.4 dBFS peak.

All 121 script words appear in order in 54 captions of one to three words. Maximum timing error was 13.7 ms. BLACK, FLICKER and STUTTER passed.

## SHIMMER warnings

| Frames | Count | What changed |
| --- | --- | --- |
| f437–449 | 13 | Bright streaks move up the irrigation channel toward the roots as rain falls and a ripple spreads. The rice stems and banks hold steady. |
| f975 | 1 | Six of eight pixels follow the needle sweeping toward red. Two lie on a tick and the edge of the D in HYDRO as the camera eases across the dial. The markings stay intact at full resolution in f974–976. |
| f1344–1347 | 4 | The pale arrowheads rise inside the blue pipe. All flagged pixels fall in columns 42–45 of the 90-pixel-wide scan. |
| f1424–1426 | 3 | The faster arrows pass above the intake. Changes stay inside the pipe in columns 44–48. The soil and waterline remain steady. |
| f1492, f1494–1515 | 23 | Blue drops fall from the eave across the farmer’s face and clothing while thin rain streaks pass behind her. The roof and calendar remain steady. |
| f1692–1695 | 4 | Falling drops and the changing rings in the foreground and left puddles cross the sampled pixels. The soil cracks stay fixed. |
| f1706–1709 | 4 | The bright ring in the right puddle contracts and fades. A rain streak also crosses the upper right at f1709. |
| f1763–1765 | 3 | Small splash droplets disperse above the open hand at f1763–1764. Rain crosses the top of the shot through f1765. |
| f1809 | 1 | Thin rain streaks pass above the farmer’s head. All 16 flagged pixels are in the top 25 rows of the 160-row scan. |
| f1845–1847 | 3 | Rain moves across the sky, cloud and field behind the table. The bowl and table edges remain solid. |
| f1902–1904 | 3 | Rain passes through the background above the steaming rice. The changes stay in the upper part of the frame, clear of the bowl and final caption. |

## Caption width warnings from gates

- f1224, cap 38 — The price caption fits below the baskets with margins on both sides.
- f1534, cap 46 — The mixed Bengali and English line fits across the porch and stays legible over the cracked field at f1562.
- f1756, cap 50 — The caption crosses the lower sari, clear of the hand, splash and face throughout the push-in.

APPROVED 46810c50c30a5632266c8a2c88ff6339
