# QA review for 39_submarines_sink_rise

Reviewed all 55 caption frames against the script. The 132 words appear in order, one to three per caption, with the Bengali and English text intact. The outlined captions remain legible at phone size and clear of the fish’s face. The tank filling and emptying, the change in depth and the final fish comparison are easy to follow.

All hard checks passed. The 1080×1920 H.264 yuv420p video runs at 30 fps for 1,844 frames. All 2,353 audio packets and the decoded PCM match the voice. The video ends 0.8 frames after the voice. Maximum caption timing error was 14.3 ms.

## SHIMMER warnings

Compared f702–707 and f1700–1705 in the MP4. Pixel counts refer to the 90×160 QA samples.

- **f704 (17 pixels)** — A small bubble crosses the left edge of the open valve cap while bright bubble rims rise through the water above it.
- **f705 (17 pixels)** — The bubble moves past the cap’s upper left corner. The bright rim of the larger bubble on the right shifts upward.
- **f706 (19 pixels)** — The left bubble clears the cap and the larger bubble approaches the top edge. The valve and hull remain steady throughout.
- **f1702 (6 pixels)** — The fish moves down and slightly right. The flagged pixels follow its tail, body and eye outlines. The water and caption stay steady.

All four warnings track intentional motion. No visible flicker on fixed surfaces or captions warrants a rerender.

APPROVED 57b4108e7539a1f8410034246f685ee0
