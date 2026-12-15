# QA review for 04_bostons_deadly_wave

Reviewed all 57 caption samples against the script. The wave, tank rupture, trapped worker, viscosity comparison and investigation read clearly at phone size. The captions stay centered and clear of faces. The cast uses generic cartoons. I saw no unintended clipping or gaps in the set.

The MP4 and sheet match the hashes in `out/qa.json`. All seven hard checks passed. The 1080×1920 H.264 yuv420p video runs at 30 fps for 2,201 frames and ends 0.2 frames after the voice. The single audio stream matches the original in all 2,810 packets and decoded PCM. Maximum caption timing error was 13.3 ms. Loudness was −17.1 LUFS with a −0.4 dBFS peak.

## Review of all 13 SHIMMER warnings

I checked each flagged frame against its neighbors in the MP4. Counts refer to pixels in the 90×160 analysis image.

| Frames and pixel counts | What moved |
| --- | --- |
| f1447 (10) | The trapped worker rocks as he strains. The changes follow his face, shoulders and overall seams while the storefront stays steady. |
| f1838 (12), f1839 (33), f1840 (9) | The red “NOT TESTED” stamp rapidly grows over the checklist. Its lettering and lower border sweep across the paper. |
| f1844 (12), f1845 (17) | The stamp shrinks back to its resting size. The checklist and desk remain stable throughout the bounce. |
| f1860 (8), f1862 (7) | The walkers bob and swing their arms. The changes follow the hat brims, faces and the nearer walker's arm. The buildings stay steady. |
| f2045 (20), f2046 (23), f2047 (24), f2048 (17), f2049 (7) | The large orange scent curl rises out of the top of the frame while narrower curls pass the window on the right. The bank lettering stays steady behind them. |

All 13 warnings correspond to intentional motion. No scene changes were needed.

## Caption width warnings from gates

- CAPWIDE f859, cap22, “Molasses-এর একটা বাদামি” fits on one line with space on both sides at f859 and f885.
- CAPWIDE f2052, cap54, “সবচেয়ে মিষ্টি জিনিসটাই…” fits on one line with the ellipsis fully visible at f2052 and f2085.

APPROVED 6bfb06222ca1812bab9f199c81f45da1
