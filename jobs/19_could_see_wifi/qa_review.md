# QA review · 19_could_see_wifi

**Pass.** I reviewed all 53 caption samples from the finished MP4. The opening sweep, weaker signal beyond the divider and return to the quiet room read clearly at phone size. At f923 the resident is entering from the right. Her face clears the edge as the camera settles and stays above the captions. The only person is a generic cartoon. I saw no exposed gaps in the set or obscured subjects on holds.

The 53 captions reproduce all 118 script words in order, with one to three words each. The largest timing error is 16 ms against a 20 ms limit. BLACK, FLICKER and STUTTER passed. The 1080×1920 H.264 yuv420p master runs at 30 fps for 1,776 frames. Video and voice both end at 59.2 s. A local recheck confirmed one MP3 stream, all 2,268 voice packets identical and matching decoded PCM. Loudness is −16.9 LUFS with a −0.3 dBFS peak.

## All 98 SHIMMER warnings

I compared each flagged frame with both neighbors and located the changed pixels in the 90×160 check. The thin signal lines cross individual pixels in one frame as they travel. The walls, picture frames and device bodies stay stable.

| Frames | What changed |
| --- | --- |
| f39-f58 | The bright cyan foreground arc sweeps from right to left across the router and resident. The largest count, 310 pixels at f49, traces its curved edge. |
| f88 | The widening cyan rings cross the wall and desk area behind the router. |
| f250-f251, f253 | The cyan waveform moves beside the antenna as the smaller arcs spread above it. |
| f479-f487 | A cyan arc enters at the right and passes behind the resident. At f487 two pixels also track her moving eye. The pupils move smoothly across f484-f491. |
| f573-f576 | Circular bands expand around the small gold sun between the antennas. |
| f701-f705 | The overhead view shows the concentric ripples expanding from the router. |
| f750-f754 | The outer ripples pass across the shelf and floor toward the partition. |
| f800-f807 | The bright arc reaches the divider and the weaker arc advances on the far side. The divider edges stay solid. |
| f893, f895-f901 | Two faint cyan arcs move right across the blue wall and pink sofa. |
| f1052, f1054-f1057, f1060, f1063, f1076, f1080 | The gold fan opens above the phone. Successive arcs rise and fade against the wall and framed picture. |
| f1190-f1194 | Violet arcs spread outward from the two tower panels. The panels and mast remain steady. |
| f1288 | Gold satellite arcs and cyan and red street signals cross the roofline and sky. |
| f1521-f1523 | Gold arcs move above the radio. At f1521 four of the 14 pixels also fall on the top grille slat. Full-resolution frames f1518-f1525 show a slight change along its thin outline as the camera moves. The slat stays intact. |
| f1592 | The red arc above the GPS pin moves toward the right edge. |
| f1621-f1622 | Gold, violet and red bands overlap above the radio, TV and GPS. The text below stays clear. |
| f1684-f1690 | Cyan rings expand behind the resident and router while the colored swells cross her torso below the face. |
| f1738, f1741-f1745, f1748 | The last cyan rings travel outward and fade as the resident opens her eyes. The flagged pixels follow the rings above the caption. |

## Caption warnings from gates

- **CAPFLASH at f1618** — “সব।” lasts six frames (f1618-f1623, 0.20 s). The single word is brief but legible against the dark floor beneath the devices.
- **CAPWIDE at f1658** — “সমুদ্রে সাঁতার কাটছি।” fits on one line with margins on both sides through f1710. The face and moving waves stay clear of the text.

APPROVED a9f959467d752893b5a9f7dd1ff63301
