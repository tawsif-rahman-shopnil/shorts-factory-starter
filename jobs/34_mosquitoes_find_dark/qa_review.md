# QA review for 34_mosquitoes_find_dark

Reviewed all 55 caption samples from the master. The blue breath trail leads from the sleeper to the mosquito and returns in the closing shot. The two wrists, eye close-up, warm landing spot and eggs read clearly at phone size. The generic cartoon sleeper's face stays above the captions. The four wide captions flagged by the gates at f0, f437, f840 and f1880 each fit on one line with side margins.

All hard checks passed. The master is 1080×1920 H.264 yuv420p at 30 fps. Its single audio stream matches the voice in all 2,464 packets and decoded PCM. The video ends 0.4 frames after the voice. All captions follow the script in order, with one to three words each and a maximum timing error of 16.3 ms. There were no black frames, flicker, stutter or loudness warnings. Loudness measured −17.3 LUFS with a −0.3 dBFS peak.

## SHIMMER review

Reproduced all 138 warnings on the 90×160 analysis frames and checked the affected areas against adjacent video frames. Ranges include both endpoints. The changes follow moving objects and camera travel. No stationary surface visibly flickers.

| Frames | Count | What changed |
| --- | ---: | --- |
| f130–136 | 7 | Blue breath dots loop around the gold quilt diamond. Its outline stays steady. |
| f180–192 | 13 | The silhouetted wings beat against the moon as the dots pass the mosquito's head. |
| f224–226 | 3 | The mosquito banks. The wings and legs cross the bright trail near the curtain. |
| f312–316 | 5 | The wing outlines sweep over the window while dots travel past the legs. |
| f369–375 | 7 | The wings pivot in the tighter view and the trail curves beneath the insect. |
| f415–417 | 3 | Dots curl beside the sleeper's mouth at the pillow edge. |
| f513–514, f517, f522–525, f527–533, f535–536 | 16 | A second exhalation forms a loop and streams left across the headboard. |
| f574–578 | 5 | The wings beat as the antennae meet the dots against the crescent moon. |
| f599–604 | 6 | Dots pass under the flying mosquito. At f603 and f604, one and two additional samples respectively follow the moving quilt trim as the view shifts. |
| f646–666 | 21 | The mosquito descends toward the pillow while the blue trail flows past its body and legs. |
| f816, f819, f870, f875, f879–880, f884 | 7 | The changes stay on the flapping wings above the sweat beads. The skin and beads remain steady. |
| f1041 | 1 | The pan to the other wrist carries the thumb, bite rims and cuff button across the sampled pixels. All four bites remain visible through the movement. |
| f1120, f1122–1123, f1128, f1132, f1134 | 6 | The eye close-up catches the wing at the upper left, dots behind the antennae and the moving window reflection in the eye. |
| f1199, f1204 | 2 | The near wing sweeps into the upper left of the eye close-up on successive beats. |
| f1242–1246 | 5 | As the view widens, the wing and its dark veins cross the upper left. All 162 changed samples at the peak, f1246, lie within columns 0–20 and rows 0–39. The window and curtain remain steady. |
| f1370, f1375 | 2 | Pale wings flutter alongside the sleeper's cheek just above the hand. |
| f1461–1474 | 14 | Wing edges and veins move as the mosquito hovers over the warm strip. |
| f1531–1534 | 4 | The wings beat against the blue background as the mosquito moves along the wrist. |
| f1574–1581, f1583–1585 | 11 | The wings make their last strokes and start folding as the feet settle. One sample at f1574 follows the front foot at the skin edge. |

APPROVED 2ca1e0e039f45ded3639245e258fb884
