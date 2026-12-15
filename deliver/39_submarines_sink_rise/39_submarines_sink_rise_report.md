# 39_submarines_sink_rise - delivery report

**DELIVERED**: every hard check passed.

- title: সাবমেরিন কীভাবে ডুবে আবার ভেসে ওঠে? | Submarine
- length: 61.4667 s, 1844 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2353/2353 packets identical to the voice, decoded PCM identical (md5 eed2189e6222127689e3704bc941c513)
- LENGTH PASS: video 61.4667 s vs voice 61.44 s (+0.8 frames)
- SYNC PASS: max 14.3 ms, mean 0.8 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [47, 41, 40], "caption": 130, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 352, "youtube_description_bytes": 442}

## Loudness

- -17.0 LUFS integrated, peak -0.4 dBFS

## QA warnings (4), with frames

- SHIMMER f704 (23.47 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f705 (23.50 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f706 (23.53 s): 19 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1702 (56.73 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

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

## stills_review.md

# Stills review · 39_submarines_sink_rise

Reviewed the opening and middle of all 15 beats at 270 × 480 per still. All 30 samples read clearly at phone size.

- In gulp and spit, the change from pale dots to blue water and back is easy to see. The curl stands out against open water at f158. The end view at f293 shows both pockets around the cabin.
- Air and float connect the cutaway to the whole hull at the waterline. The raised cap and bubbles are distinct in valve and exchange. The coral, level marks and side fin give sink, balance and plane clear focal points.
- The orange bottle is easy to follow from reserve into expel. The surface ripple gives rise a clear destination. The orange fish reads against the reef and remains distinct beside the hull at f1786.
- Close-ups crop the surrounding hull while keeping the featured detail in view. No unintended subject clipping, foreground obstruction or gaps in the set were visible. The only character is a generic cartoon fish. Its face stays above the 62–76% caption band. No human likenesses appear.

The gates reported zero hard failures. All four CAPWIDE captions fit on one line over open water with visible margins on both sides.

| Caption | Warning frame | Checked stills |
| --- | --- | --- |
| 28 | 905 | 911 |
| 37 | 1196 | 1241 |
| 45 | 1478 | 1484 |
| 53 | 1728 | 1734, 1786 |

APPROVED e7bd4fec5d2cd6aab0f726ef1abcbc61

## Gates report

# Gates - 39_submarines_sink_rise

**PASS**: 0 hard, 4 warnings, 0 waived

## Warnings

- CAPWIDE cap28 x1 frames 905-905: 25 chars "নির্দিষ্ট গভীরতায় থামতে,"
- CAPWIDE cap37 x1 frames 1196-1196: 21 chars "Submarine-এ রাখা থাকে"
- CAPWIDE cap45 x1 frames 1478-1478: 21 chars "Submarine আবার হালকা…"
- CAPWIDE cap53 x1 frames 1728-1728: 22 chars "submarine সেটারই বিশাল"

## Notes

- timeline word timings within 0 ms of words.json
