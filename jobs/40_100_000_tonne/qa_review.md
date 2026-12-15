# QA review for 40_100_000_tonne

Reviewed all 58 caption samples from the final MP4 against the script. The captions are legible at phone size and stay centred near 70% of frame height. The digits and “Archimedes” appear as written. No faces, unintended clipping or gaps in the set are visible.

- At frames 19–224, the nail drops below the surface while the ship stays afloat. The waterline makes the contrast clear.
- The single drop at frame 976 and the broad stream at frame 1470 show the difference in displacement. The unequal arrows at frame 1035 and matching arrows at frame 1664 are easy to compare above the captions.
- The breach at frame 1934, inflow at frame 2011 and submerged hull at frame 2105 make the ending clear.

The earlier CAPWIDE warning for caption 7 at frame 314 was triggered by its 23 characters. At full size, “উত্তর দিয়েছিলেন প্রায়” fits on one line with clear margins on both sides. It also reads clearly at frame 334 on the sheet.

The QA report passed with zero hard failures and zero warnings. All 2,700 audio packets and the decoded PCM match the voice. The 2,115-frame video ends 0.6 frames after the voice. Maximum caption timing error was 13.3 ms, within the 20 ms limit. The master is 1080×1920 H.264 yuv420p at 30 fps with one MP3 audio stream.

APPROVED c4c8c4c10ab24de01179d12cea411791
