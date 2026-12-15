# QA review for 17_every_human_jumped

I reviewed all 49 caption samples and compared each of the 21 SHIMMER flags with the preceding and following frames of the MP4. All seven hard checks passed. The flagged pixels follow moving details. The buildings, signpost and lettering stay stable.

The jump reads clearly against the shadows on the paving. The pointer separates from the gold mark and lines up again on landing. The three signs and the final sideways step make the crowd problem clear. The cast consists of generic cartoons. No sampled caption covers a face. The sheet labels overlap a few hats, but the unlabelled frames at f320, f785 and f1207 show the full heads.

One visual limitation is visible at f704. The gold arrowhead goes into the globe as the shoe presses down, so the two tips are only briefly visible together. The shoe, contact point and upward reaction remain clear. The pointer then shows Earth's displacement. I judged the shot readable and left it unchanged.

## SHIMMER warnings

The counts below are pixels in the runner's 90 × 160 comparison. Each count follows its frame number.

| Frames and pixel counts | What moves across those pixels |
| --- | --- |
| f117 (8) | The front row rises past the post. The pixels follow hat brims, facial features and raised hands below the bread sign. |
| f570 (6), f574 (8) | The crowd starts to crouch. Eyes and clothing edges descend as the knees bend and the feet stay planted. |
| f576 (9), f577 (8), f581 (10) | The front row sinks into the low pose. The thin outlines around eyes, glasses and sleeves move down with the faces and arms. |
| f582 (57) | The whole row reverses direction. Between f581 and f583, hands swing out from the hips, legs straighten and the faces change expression. The simultaneous arm sweep accounts for the largest count. |
| f711 (17), f712 (21) | The cyan arrow shrinks toward the sole as the leg straightens. The dark edges of the arrowhead move inward and down over successive frames. |
| f719 (8), f720 (8), f721 (7), f722 (6), f723 (9) | The shoe lifts. Its buckle, outline and small gold highlight near the toe rise together, opening a gap above the platform. |
| f1176 (9), f1177 (14), f1178 (12) | The miniature jumpers touch down and swing their arms from overhead to shoulder height. The changing pixels trace the arms above the dial. |
| f1179 (14), f1180 (15), f1181 (16) | The hands continue down past the jumpers' waists as their eyes open and knees bend. The platform rim stays steady. |
| f1331 (7) | A four-point glint crosses the far right of the water reflection. It travels right through f1329–f1331 and leaves the frame at f1332. The reflected windows stay steady. |

## Other checks

- All 116 script words appear in order, one to three per caption. Maximum timing error is 13.7 ms against the 20 ms limit.
- The MP4 is 1080 × 1920 H.264 yuv420p at 30 fps. All 1,848 frames span 61.6 seconds, exactly matching the voice. The local mux proof confirmed one audio stream, 2,360 identical packets and identical decoded PCM. Loudness is −17.2 LUFS with a −0.4 dBFS peak. No LOUD warning fired.
- CAPWIDE at f907 fits on one line below the balance. At f1649 the caption touches the bottom of the water bottle during the camera move. The droplet and caption remain legible.
- The earlier EDGE warnings concern peripheral crowd members at f106–120, f468–490, f492–516, f550–584, f610–616, f1352–1362, f1386–1394, f1422–1450, f1452, f1604–1618, f1690–1694, f1780–1802 and f1842–1846. Spot checks in each range show the featured faces or signs remain clear.

APPROVED b8256582c2a89b2521d7bc86c227c1ce
