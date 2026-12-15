# QA review for 25_zebras_have_stripes

Reviewed all 47 caption samples at phone size. The buckle makes the horse disguise clear, the three coats are easy to distinguish, and the single fly on the striped sample is visible above the caption. The bite, crossed-out tag and mesh read clearly. Both people are generic cartoons. Faces stay clear of the text, and the sets fill the frame.

All hard checks passed. The 47 captions preserve the script in order, with one to three words each and a maximum timing error of 13.3 ms. The master has 2,067 frames at 1080×1920, 30 fps, H.264 yuv420p. Its single audio stream matches all 2,638 voice packets and the decoded PCM checksum. The picture ends 0.6 frames after the voice. Loudness was −16.9 LUFS with a −0.4 dBFS peak.

The separate CAPWIDE gate warning at f684 is acceptable. “কয়েকটা ঘোড়াকে পরানো” fits on one line with room on both sides over open grass.

## All 104 SHIMMER warnings

I compared the flagged pixels with the preceding and following frames. The changes follow the actions below. The backgrounds, stationary markings and captions stay stable. Frame ranges are inclusive.

| Frames | What changed |
| --- | --- |
| f242–f243 | The pencil sweeps across the top of the notebook as it draws the curve of the red question mark. |
| f372–f376 | The diagonal edge of the turning page moves up and left from the lower right corner. The drawing remains steady. |
| f654, f657, f665 | The striped coat unfolds in the fitter’s hands. The fold moves down across the stripes and the buckle descends with the hem. |
| f972 | The fly enters from the left with its wings beating above the pencil. |
| f1015–f1023 | The wings open and close as the fly clears the pencil tip and crosses the barn door. The door and fence stay steady. |
| f1151, f1239, f1246 | The beating wings move across the hedge and barn window as the fly approaches the horse. |
| f1347, f1351, f1355, f1363–f1364, f1366 | The fly banks against the sky. The changing pixels follow its wing tips. |
| f1371–f1372, f1374–f1375, f1379–f1380, f1383, f1390–f1391, f1395, f1399, f1402 | The fly continues right with rapid wingbeats and starts extending its legs. |
| f1410, f1413, f1418, f1421, f1429, f1433, f1437, f1440, f1445 | The fly approaches with its feet down. The wings alternate between raised and folded positions while the coat edge stays fixed. |
| f1448–f1449, f1451–f1467 | Two smaller flies enter from the left above and below the first. The changes track the three sets of wings. |
| f1485, f1487, f1489–f1490, f1493, f1496, f1498–f1505, f1507–f1509 | The closer view enlarges the wingbeats beside the striped trim. The lead fly raises its wings at f1503 and lowers them again at f1504. |
| f1510–f1515 | The lead fly hits the coat and tilts back. Short yellow impact lines expand beside its head as the wings keep beating. |
| f1577 | Two flies beat their wings as they retreat to the left at different heights. |
| f1806 | The perched fly makes a small wing movement over the zebra’s shoulder. The warning triangle, stripes and bite marker remain steady. |
| f1890–f1893 | The pencil draws the first diagonal across the swinging tag as the zebra blinks. |
| f1894–f1898, f1900 | The pencil lifts across the stripes to start the second diagonal, then draws back down to the left. Its fast return accounts for the peak of 130 pixels at f1894. The red X stays in place after the pencil leaves. |

APPROVED e9f0ee8a1e663e516127124b0220e1a1
