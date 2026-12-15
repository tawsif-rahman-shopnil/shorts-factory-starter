# QA review for 05_miss_unsinkable_woman

Reviewed all 60 caption samples from the finished MP4 and checked the flagged frames against their neighbors. The sheet and MP4 match the hashes in `out/qa.json`.

The captions are legible at phone size and clear of faces. The cast uses generic cartoons. The TITANIC lettering builds from “TI” at f727 to the full name by f743. Boat 16 is readable above the caption at f998. The closing lifebuoy and caption remain separate through f2047.

Both CAPWIDE warnings from gates fit on one centered line with space on either side. I checked “সবচেয়ে বড় দুর্ভাগ্যও” at f101 and “Iceberg-এর সঙ্গে ধাক্কা।” at f744.

## All 19 SHIMMER warnings

I located the flagged pixels on the 90 × 160 analysis frames and checked the corresponding motion in the MP4. Counts below follow frame order within each range.

| Frames | Pixels per frame | What changed |
| --- | --- | --- |
| f229–230 | 12, 10 | Violet strides past the orange door. Her cap and face bob as her arms swing and her feet change position. The door and name sign stay steady. |
| f1496–1501 | 11, 11, 16, 14, 10, 11 | Violet descends from her jump. The changes follow the outlines of her face, raised arms and uniform as she clears the boat. |
| f1502–1507 | 18, 15, 10, 16, 12, 9 | Her feet enter the water and the splash rises across her uniform and face. The changes move down with her head and arms as she submerges. The boat and ship remain steady. |
| f1940–1944 | 10, 32, 41, 35, 7 | Violet lowers both arms after serving tea. The largest change at f1942 follows her forearms and hands. The calendar advances once from FEB to MAR at f1941 and holds. |

These warnings come from continuous character motion. I found no flicker in the set, signs or captions.

## Technical checks

All hard checks passed. The 1080 × 1920 H.264 yuv420p video runs at 30 fps for 2,048 frames and ends 0.8 frames after the voice. The sole audio stream matches all 2,614 source packets and the decoded PCM hash. Maximum caption timing error was 16.3 ms. Loudness was −17.6 LUFS with a −0.3 dBFS peak. No LOUD warning was raised.

APPROVED 828ed49107a3f0a704cd0802a9e7a9b9
