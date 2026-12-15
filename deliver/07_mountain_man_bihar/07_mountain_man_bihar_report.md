# 07_mountain_man_bihar - delivery report

**DELIVERED**: every hard check passed.

- title: ২২ বছর ধরে পাহাড় কাটলেন কেন? | Dashrath Manjhi
- length: 68.3333 s, 2050 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2617/2617 packets identical to the voice, decoded PCM identical (md5 7f65a36204552c7591736ddb4dbfd889)
- LENGTH PASS: video 68.3333 s vs voice 68.32 s (+0.4 frames)
- SYNC PASS: max 13.3 ms, mean 1.3 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [47, 48, 50], "caption": 132, "hashtags": 4, "keywords_own": 13, "keywords_merged": 13, "youtube_tags_chars": 333, "youtube_description_bytes": 431}

## Loudness

- -17.3 LUFS integrated, peak -0.1 dBFS

## QA warnings (15), with frames

- SHIMMER f542 (18.07 s): 13 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f601 (20.03 s): 28 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f603 (20.10 s): 42 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f959 (31.97 s): 13 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f967 (32.23 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f968 (32.27 s): 27 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f969 (32.30 s): 29 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f970 (32.33 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f971 (32.37 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f979 (32.63 s): 22 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f980 (32.67 s): 32 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f981 (32.70 s): 39 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f982 (32.73 s): 20 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1330 (44.33 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1331 (44.37 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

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

## stills_review.md

# Job 07 stills review

Reviewed all 38 opening and midpoint stills for the 19 beats at phone size. Each beat has a clear subject. Faces stay above the 62–76% caption band. I found no clipped heads or key props, exposed set edges or unintended gaps. The cast uses generic kit cartoons. Names and the Mountain Man title appear as text, with no portrait likenesses.

- The opening gives the worker headroom at frame 41. The hand insert at 63 shows the whole hammer before the wide ridge reveal at 133.
- The location signs and red detour lead into the two name cards. The fallen pot at 655 is easy to connect to the dusk close-up at 721 and its return at 1984 and 2014.
- The vow keeps the face in frame at 862. Both goats are visible at 952 and the hammer and chisel are distinct at 1036. The crack, villagers and returning worker read clearly through the next three beats.
- The year counter and deepening cut lead into the 1960–1982 cards and the 110 m passage. The green 15 KM line crosses the ridge where the red 55 KM route went around it. The title board, resting hammer and final view through the pass are unobstructed.

The gates reported zero hard failures and six warnings. The two CAPWIDE captions starting at frames 701 and 1666 fit on one line with space on both sides at 721 and 1672. The four APPEAR warnings are paired character changes at 1325 and 1378. The worker stays in place as his hair greys when the counter advances to 10 and 22.

APPROVED a2a5389918bd40bc27a40e978a95da76

## Gates report

# Gates - 07_mountain_man_bihar

**PASS**: 0 hard, 6 warnings, 0 waived

## Warnings

- APPEAR years0 x4 frames 1325-1378: dashrathm#1 appears in view without a cut
- CAPWIDE cap19 x1 frames 701-701: 22 chars "সময়মতো চিকিৎসা পাননি।"
- CAPWIDE cap42 x1 frames 1666-1666: 21 chars "55 কিলোমিটারের যাত্রা"

## Notes

- timeline word timings within 0 ms of words.json
