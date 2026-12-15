# 17_every_human_jumped - delivery report

**DELIVERED**: every hard check passed.

- title: 8 বিলিয়ন মানুষ একসাথে লাফ দিলে কি পৃথিবী কেঁপে উঠবে?
- length: 61.6 s, 1848 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2360/2360 packets identical to the voice, decoded PCM identical (md5 4990efc76a4c5e1277a5c79add4f9e57)
- LENGTH PASS: video 61.6 s vs voice 61.6 s (+0.0 frames)
- SYNC PASS: max 13.7 ms, mean 1.5 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [53, 57, 42], "caption": 150, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 343, "youtube_description_bytes": 461}

## Loudness

- -17.2 LUFS integrated, peak -0.4 dBFS

## QA warnings (21), with frames

- SHIMMER f117 (3.90 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f570 (19.00 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f574 (19.13 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f576 (19.20 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f577 (19.23 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f581 (19.37 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f582 (19.40 s): 57 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f711 (23.70 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f712 (23.73 s): 21 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f719 (23.97 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f720 (24.00 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f721 (24.03 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f722 (24.07 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f723 (24.10 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1176 (39.20 s): 9 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1177 (39.23 s): 14 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1178 (39.27 s): 12 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1179 (39.30 s): 14 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1180 (39.33 s): 15 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1181 (39.37 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1331 (44.37 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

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

## stills_review.md

# Stills review for 17_every_human_jumped

I reviewed the opening and middle of all 15 beats at 270 × 480 on the sheet, checked the 30 individual stills and spot-checked the jump, landing, signs and final reaction in the gate frames.

## Phone-size read

- The teal hat and dotted dress pick out the lead as the square fills. The gap under the row's shoes at frame 120 carries into the miniature jumpers at 121. The countdown leaves the feet and shadows clear at takeoff.
- The pointer, shoe, gold mark and tilted balance make the model easy to follow. The lens shows the gap, the atom comparison and the return to alignment at 1228. The label on the sheet overlaps the hats at 775. The original frame has headroom.
- The upright lamp and its reflection show calm water. The woman's change of expression, narrow exit and three left arrows make the crowd problem clear. At 1649 the caption touches the bottle's base as the camera rises to the bus. The droplet remains clear, and the whole bottle is visible at 1635. The last frame at 1847 holds the woman's startled look beside the post.

No face falls under a caption in the reviewed frames. The cast and miniatures are generic kit cartoons. No public likeness, clipped focal subject, geometry cutting through a subject or gap in the set was visible. The 79 gate probes passed. All 34 stationary prop checks showed at least 96% visibility with no split.

## Gate warnings

The 663 EDGE flags concern people at the edges of the crowd. The framing keeps the action and the featured faces or signs clear.

| Beat | Flagged frame ranges | What stays clear |
| --- | --- | --- |
| Hook, gather | 106–120, 468–490 | The lead and the center of the front row |
| Count | 492–516, 550–584, 610–616 | The three jumpers and their feet |
| Turn, home | 1352–1362, 1386–1394, 1422–1450, 1452 | The woman's eyes and the direction of her glance |
| Needs | 1604–1618, 1690–1694 | The signs above the crowd |
| Payoff | 1780–1802, 1842–1846 | The woman beside the fixed post |

CAPWIDE flagged caption 25 at frame 907. At 914, “চেয়ে কল্পনাতীত বেশি।” fits on one line with wide margins on the plain orange area below both pans.

APPROVED 85f941b3e6c96c39fa9dd3e1fd47b877

## Gates report

# Gates - 17_every_human_jumped

**PASS**: 0 hard, 664 warnings, 0 waived

## Warnings

- CAPWIDE cap25 x1 frames 907-907: 21 chars "চেয়ে কল্পনাতীত বেশি।"
- EDGE count0 x101 frames 492-516: shopper2 face cut by the frame edge
- EDGE count1 x117 frames 550-584: youngman face cut by the frame edge
- EDGE count2 x23 frames 610-616: shopper2 face cut by the frame edge
- EDGE gather2 x94 frames 468-490: youngwoman face cut by the frame edge
- EDGE home0 x1 frames 1452-1452: man face cut by the frame edge
- EDGE hook2 x63 frames 106-120: youngwoman face cut by the frame edge
- EDGE needs0 x83 frames 1604-1618: man face cut by the frame edge
- EDGE needs3 x18 frames 1690-1694: woman face cut by the frame edge
- EDGE payoff1 x71 frames 1780-1802: shopper face cut by the frame edge
- EDGE payoff3 x9 frames 1842-1846: man face cut by the frame edge
- EDGE turn0 x18 frames 1352-1362: man face cut by the frame edge
- EDGE turn1 x5 frames 1386-1394: shopper face cut by the frame edge
- EDGE turn2 x60 frames 1422-1450: grandma face cut by the frame edge

## Notes

- timeline word timings within 0 ms of words.json
