# Job 30 QA review

Reviewed all 48 caption samples against the script. The gold arcs at the presenter’s waist introduce the growl, the cutaway shows the squeeze and the contrast between the empty and full channel, and her smile lands on the closing line. Both figures are generic cartoons. Faces stay clear of the captions, and the sampled frames show no clipped text or gaps in the sets.

All seven hard checks passed. The 1080 × 1920 H.264 yuv420p master runs at 30 fps for 1,716 frames (57.2 s), ending exactly with the voice. Its single audio stream matches all 2,191 voice packets and the decoded PCM. All 123 words appear in order in groups of 1–3, with a maximum timing error of 13.7 ms. No black frames, flicker, stutter or loudness warning.

## SHIMMER review

Compared each of the 28 flagged frames with both neighbors in the MP4 and located the changed pixels on the 90 × 160 QA grid.

| Frames | What changed |
| --- | --- |
| f82 | The colleague looks up as the presenter looks down. The changes follow their eyes and the expanding gold arcs beside her arm. The desk and window stay steady. |
| f204 | As the presenter lowers her head, the outline, eyes and narrow cream sari border shift together. The green wall stays steady. |
| f266–f267, f269 | The moving pinch pushes the amber crumb up and right. The thin highlights and outlines on both coral bands move with the contraction. |
| f309 | The pinch relaxes behind the crumb. The highlighted edges of the upper and lower bands move apart smoothly through f310. |
| f1294–f1301 | The gold echo and its two fainter trails descend and turn at the lower edge of the channel. The largest change, 28 pixels at f1296, follows the arcs. |
| f1302–f1310 | The same arcs travel upward and rotate at the upper edge. The surrounding tube stays stable. |
| f1312–f1314 | The trailing arcs follow the turn as the leading pair heads down again. The marks stay inside the channel and clear of the caption change. |
| f1701, f1705 | Small head movements during the last word shift the hair, eyes, face outline and neckline. The mouth closes into a smile at f1706. The room stays steady. |

These changes follow the animation. No persistent surface flicker or caption instability was visible.

## Caption width

Rechecked the three CAPWIDE notices at full width. Caption 27 (f970–f997), 31 (f1121–f1153) and 35 (f1270–f1313) each fit on one line with clear margins on both sides at f984, f1137 and f1292 respectively.

APPROVED bf728d0d5816f9e9d01330f75726a8f8
