# QA review — 13_sun_disappeared_right

Reviewed all 55 caption samples from the finished MP4. The last point of light stays visible after the Sun vanishes, the stopwatch reaches 08:20, and Earth's straight path separates clearly from the dotted orbit. The shopper's face stays clear of the captions. The three CAPWIDE captions at f971, f1375 and f1596 each fit on one line with both margins visible in the MP4.

All hard checks passed. The 1080×1920 H.264 yuv420p video runs at 30 fps for 1,882 frames and ends 0.4 frames after the voice. The single audio stream matches all 2,402 voice packets and the decoded PCM. Caption words and order match the script, with a maximum timing error of 16.7 ms. Loudness measured −17.5 LUFS with a −0.3 dBFS peak.

## SHIMMER warnings

I compared f1325–1332 and f1715–1722 at phone size and inspected the flagged areas at full resolution. Pixel counts refer to the 90×160 QA image.

| Frame | Pixels | What changed |
| --- | ---: | --- |
| f1328 | 14 | All 14 samples lie in one column along the left inside edge of the thermometer tube. A narrow dark step moves down the edge as the camera follows the falling level. It is barely visible at phone size. The wall and caption stay steady. |
| f1717 | 15 | Earth rises along the left side of the orbit. The flagged pixels sit on the two sides of the passing globe. |
| f1718 | 12 | Both groups move up and right with Earth as it rounds the upper-left arc. |
| f1719 | 8 | The groups follow the globe's rim farther up the arc. The orbit line stays continuous behind it. |
| f1720 | 7 | The remaining changes track Earth as it approaches the top of the orbit. The star field and caption remain steady. |

The brief edge change and the orbital motion leave the shots readable. No correction is needed.

APPROVED cc9a00335bc5e47edef4f5cbcc60aef1
