# Job 07 QA review

I reviewed all 52 caption samples and compared each flagged frame with its neighbours in the master. The Bengali captions stay legible and clear of faces. The cast uses generic cartoons. The tree trunk at f320 passes across the walkers on the way to the TOWN sign. At f551 the camera crosses the field between the two introductions. Both moves resolve cleanly.

All hard checks passed. The 1080×1920 H.264 yuv420p master runs at 30 fps for 2,050 frames and ends 0.4 frames after the voice. All 2,617 audio packets and the decoded PCM match the source. The maximum caption timing error was 13.3 ms. The words and order passed CAPWORDS. There were no black frames, flicker or stutter failures and no loudness warning.

## All 15 SHIMMER warnings

| Frames | What changed |
| --- | --- |
| f542 | The white lettering moves inward as the blue Dashrath Manjhi card shrinks away. The rock behind it stays steady. |
| f601 | Falguni steps left. Her swinging arm crosses the blue sari as her feet pass each other. |
| f603 | Her stride continues as the red Falguni Devi card shrinks. The changes follow her outline and the moving letters. |
| f959 | The seller spreads both arms above the goats. His hands and forearms move through the flagged area. |
| f967, f968, f969, f970, f971 | The buyer lifts and spreads his arms behind the brown goat. The thin outlines sweep upward across the background. |
| f979 | The seller starts lowering his arms beside the coin pouch. |
| f980, f981, f982 | The seller brings his hands to his sides as the buyer draws his arms inward. The changes track both sets of forearms. |
| f1330, f1331 | A diagonal shadow edge moves down and left across the upper rock as the passage deepens. The year board holds at 10. The rock texture recedes continuously without flashing. |

The six earlier gate warnings also read cleanly in the master. Both CAPWIDE lines at f701 and f1666 fit on one line with side margins. The four APPEAR events occur in pairs at f1325 and f1378 as the worker's hair greys in place at years 10 and 22.

APPROVED abbaa4cfd198e555ccbb6b06005cb009
