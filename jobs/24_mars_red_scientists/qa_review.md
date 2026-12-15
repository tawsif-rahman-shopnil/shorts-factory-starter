# QA review for 24_mars_red_scientists

Reviewed all 58 caption samples against the script. The opening crater pulls back to reveal the textbook, the lab screen and dust sample make the comparison clear, and the blue water returns the viewer to the same crater. The outlined captions stay readable at phone size. Both cartoon scientists’ faces remain above the captions. I saw no unintended clipping or gaps in the set.

The QA report shows zero hard failures. The 1080×1920 H.264 yuv420p master runs for 2,040 frames at 30 fps and ends with the 68.0 s voice. All 2,605 audio packets and the decoded PCM match the source. Caption order and word counts passed, with a maximum timing error of 16.7 ms.

## SHIMMER warnings

- **f920, 20 pixels** — Across f918–922 the monitor moves upward smoothly. At the 90×160 analysis size, 18 flagged pixels follow the thin cyan baseline of the graph. The other two fall on the satellite and the dust in the dish. The line stays visible throughout.
- **f1140, 8 pixels** — Across f1138–1142 the camera pulls back as the ferrihydrite label fades in. One pixel tracks the pale outline of the sample on the monitor and seven track details in the dish below. The background and screen remain steady in brightness.

Both warnings come from moving edges crossing the sampling grid. Neither sequence shows visible flicker.

## Caption warnings from gates

- **CAPWIDE f254, f506 and f1270** — “গল্পটা আরেকটু অন্যরকম।”, “দীর্ঘদিন scientist-রা” and “ঠান্ডা জলের উপস্থিতিতে।” each fit on one line with clear margins on both sides.
- **CAPFLASH f1034** — “ফল?” appears for five consecutive frames, f1034–1038, against the dark blue screen. The short question is legible and gives way to “Mars-এর লাল” at f1039.

APPROVED 9e22b4100212f147f14b5b929abfe58c
