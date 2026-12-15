# 40_100_000_tonne - delivery report

**DELIVERED**: every hard check passed.

- title: পেরেক ডোবে, ১ লাখ টনের লোহার জাহাজ ভাসে কীভাবে?
- length: 70.5 s, 2115 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2700/2700 packets identical to the voice, decoded PCM identical (md5 5b03d5fd70d688610a59aed5cc17ccc6)
- LENGTH PASS: video 70.5 s vs voice 70.48 s (+0.6 frames)
- SYNC PASS: max 13.3 ms, mean -2.9 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [47, 35, 43], "caption": 111, "hashtags": 4, "keywords_own": 13, "keywords_merged": 13, "youtube_tags_chars": 301, "youtube_description_bytes": 357}

## Loudness

- -16.6 LUFS integrated, peak -0.4 dBFS

## QA warnings (0), with frames


## qa_review.md

# QA review for 40_100_000_tonne

Reviewed all 58 caption samples from the final MP4 against the script. The captions are legible at phone size and stay centred near 70% of frame height. The digits and “Archimedes” appear as written. No faces, unintended clipping or gaps in the set are visible.

- At frames 19–224, the nail drops below the surface while the ship stays afloat. The waterline makes the contrast clear.
- The single drop at frame 976 and the broad stream at frame 1470 show the difference in displacement. The unequal arrows at frame 1035 and matching arrows at frame 1664 are easy to compare above the captions.
- The breach at frame 1934, inflow at frame 2011 and submerged hull at frame 2105 make the ending clear.

The earlier CAPWIDE warning for caption 7 at frame 314 was triggered by its 23 characters. At full size, “উত্তর দিয়েছিলেন প্রায়” fits on one line with clear margins on both sides. It also reads clearly at frame 334 on the sheet.

The QA report passed with zero hard failures and zero warnings. All 2,700 audio packets and the decoded PCM match the voice. The 2,115-frame video ends 0.6 frames after the voice. Maximum caption timing error was 13.3 ms, within the 20 ms limit. The master is 1080×1920 H.264 yuv420p at 30 fps with one MP3 audio stream.

APPROVED c4c8c4c10ab24de01179d12cea411791

## stills_review.md

# Stills review for 40_100_000_tonne

Reviewed the opening and middle of all 18 beats at phone size, plus the saved probe frames for the reveals. All 36 stills read clearly.

- **Drop and ship.** The nail stands out against the plank and water. The ring leads to the orange stripe. The whole freighter fits at f185, with the stern close to the left edge at f225 as the camera moves toward the stripe.
- **Scroll and name.** The blue line and Greek border lead into the tank drawing. Archimedes appears only in lettering and the caption at f464. There are no people, portraits or faces in the caption band anywhere in the sheet.
- **Spill, lift, measure, solid and sink.** The stream into the cup at f627 contrasts with the single drop at f966. Both arrows are easy to compare at f817. The much longer amber arrow beside the sinking nail at f1039 makes the difference clear.
- **Bow, air, bowl, volume, balance and afloat.** The orange stripe links the bow to the open section and the model. The pale cavity, thin shell and blue water stay distinct. The full bowl at f1380, broad overflow at f1478 and equal arrows at f1649 are clear above the captions.
- **Shape, hole and flood.** The drawn nail head touches the left rim in the close view. The pullback at f1866 shows the full pointed nail and hollow U, both easy to distinguish. The breach at f1938 leads to the stream at f2000 and the submerged hull beneath the ring at f2114.

**CAPWIDE, caption 7, f314.** “উত্তর দিয়েছিলেন প্রায়” fits on one line with clear margins over blank paper at f314 and f320. No caption change needed.

No unintended clipping or gaps in the set were visible. The 166 browser probes reported no split held props and at least 90% visibility on holds. The gates passed with zero hard failures and the one width warning above.

APPROVED 15f36f1d6dac79e1f7dce004752ad7e2

## Gates report

# Gates - 40_100_000_tonne

**PASS**: 0 hard, 1 warnings, 0 waived

## Warnings

- CAPWIDE cap7 x1 frames 314-314: 23 chars "উত্তর দিয়েছিলেন প্রায়"

## Notes

- timeline word timings within 0 ms of words.json
