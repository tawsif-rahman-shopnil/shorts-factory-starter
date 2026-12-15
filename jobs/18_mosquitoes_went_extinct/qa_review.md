# Job 18 QA review

**Pass.** I checked all 55 caption frames against the script. The Bengali text, English terms and digits read clearly in sequence. The captions stay clear of faces, including the crowd and the scientists. The empty sun at the end echoes the opening mosquito silhouette. The sets fill the frame and the characters are generic cartoons.

All hard checks passed. The 1080×1920 H.264 yuv420p master runs at 30 fps for 1,827 frames. Its single audio stream matches the voice in all 2,332 packets and in decoded PCM. The picture ends 0.6 frames after the voice. Maximum caption timing error was 15.3 ms. Loudness was −16.8 LUFS with a −0.3 dBFS peak.

## All 59 SHIMMER warnings

I reproduced the flagged pixels at 90×160 and compared each frame with its neighbors in the MP4. The changes follow moving details. I found no flicker on fixed surfaces or captions.

| Frames | What changed |
| --- | --- |
| f61, f62, f63, f65, f66, f67, f68, f70, f71, f73 | The mosquito beats its wings against the sun. Its legs and shadow draw inward as the silhouette shrinks away. |
| f365 | The bottom edge of the turning calendar leaf passes over the back row of paper heads. |
| f409, f410 | The back row folds down as the next row starts to tip. White faces and dark outlines cross briefly. |
| f414, f415, f416 | The fold moves through the middle and front rows. The heads narrow as the figures turn edge-on. |
| f646 | Three pixels follow the striped abdomen under the lens. Three more follow the thin gold line at the bottom of the book as the view moves down the page. |
| f1035, f1036, f1037 | The larva bends, moving the dark outlines of its segments. Small bubbles rise through the lower part of the frame. |
| f1105, f1108, f1109, f1110, f1111, f1113 | The fish swims right and slightly down. Its tail, eye and mouth move with it. Bubbles rise past the fish and above the caption. |
| f1194 | The frog pulls the mosquito toward its mouth on the tip of its retracting tongue. |
| f1213, f1214, f1215, f1216, f1217 | A second mosquito climbs past the right reeds. The changes move up and right with its wings and legs. |
| f1351, f1352, f1353, f1354, f1355, f1356, f1357, f1360, f1362, f1365 | The pale wings pivot over the red flower. The changes stay on the wings and their dark veins as the insect feeds. |
| f1535, f1536, f1537, f1538, f1539, f1540 | The hand and crank rise on the right as the illustrated board starts to turn. The paper pieces tilt with it. |
| f1543, f1544, f1545, f1546, f1547, f1548, f1549, f1550, f1551, f1552, f1554 | The board turns edge-on, then reveals its reverse as the hand comes down. The rim, cutouts and crank move continuously through the turn. |

APPROVED 72a913855b462d4eee6c08868669144b
