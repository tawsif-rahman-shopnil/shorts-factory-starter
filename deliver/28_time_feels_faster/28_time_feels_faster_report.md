# 28_time_feels_faster - delivery report

**DELIVERED**: every hard check passed.

- title: বয়স বাড়লে কেন মনে হয় সময় এত দ্রুত কেটে যায়?
- length: 68.1 s, 2043 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2608/2608 packets identical to the voice, decoded PCM identical (md5 c46a83bc7cdad889cea5c69e851686af)
- LENGTH PASS: video 68.1 s vs voice 68.08 s (+0.6 frames)
- SYNC PASS: max 13.7 ms, mean -0.5 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [48, 49, 54], "caption": 90, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 404, "youtube_description_bytes": 308}

## Loudness

- -17.2 LUFS integrated, peak -0.3 dBFS

## QA warnings (21), with frames

- SHIMMER f1102 (36.73 s): 13 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1103 (36.77 s): 15 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1104 (36.80 s): 77 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1127 (37.57 s): 6 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1194 (39.80 s): 33 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1195 (39.83 s): 63 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1269 (42.30 s): 18 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1785 (59.50 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1834 (61.13 s): 22 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1892 (63.07 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1893 (63.10 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1894 (63.13 s): 19 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1895 (63.17 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1896 (63.20 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1897 (63.23 s): 14 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1898 (63.27 s): 14 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1899 (63.30 s): 31 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1900 (63.33 s): 45 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1901 (63.37 s): 41 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1902 (63.40 s): 18 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1903 (63.43 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review · 28_time_feels_faster

Reviewed all 59 caption samples against the script. The unfolding calendar, the gold year on the 5 and 50 boards, and the filled and empty album pages read clearly at phone size. The kite connects the opening calendar to the final painting. The generic cartoon faces stay clear of the captions. No visible set gaps or unintended cropping obscured the story.

The earlier CAPWIDE warning at f998 is clear in the MP4. “ছোটবেলায় সবকিছু নতুন।” fits on one line with margins on both sides at f998, f1004 and f1023.

## All 21 SHIMMER warnings

Compared each flagged frame with both neighbors in the MP4. Counts below are pixels in the 90 × 160 analysis image, in frame order.

| Frames | Pixels | What changed |
| --- | --- | --- |
| f1102, f1103, f1104 | 13, 15, 77 | The bicycle wheels, frame and mount slide left as the camera starts across to the wave. The dark outlines move together. |
| f1127 | 6 | The camera settles on the wave. The left page edge and fine details in the print shift slightly together. |
| f1194, f1195 | 33, 63 | The school doorway, windows and gold mount move left as the bicycle print enters on the right. The school stays intact. |
| f1269 | 18 | The wave mount and its top corners shift as the view widens to reveal the adjoining album folds. |
| f1785 | 7 | All seven pixels lie on the thin inner left border of the blank canvas. The line moves right continuously as the camera pulls back. |
| f1834 | 22 | The two paving joints below the caption move upward across the sample rows. Both lines remain continuous through f1833–f1835. |
| f1892–f1897 | 10, 16, 19, 10, 10, 14 | The brush lifts diagonally off the kite. The changing pixels follow its shaft, tip and the hand at the left edge. |
| f1898–f1903 | 14, 31, 45, 41, 18, 8 | The red tip and gold band pass over the upper left corner and exit. The finished kite and canvas stay steady. |

The motion explains each warning. No fixed surface flickers. No story changes needed.

## Master checks

All hard checks passed. The H.264 yuv420p video is 1080 × 1920 at 30 fps. Its 2,043 frames end 0.6 frame after the voice. The single MP3 stream matches all 2,608 voice packets and the decoded PCM hash. Maximum caption timing error was 13.7 ms. Loudness was −17.2 LUFS with a −0.3 dBFS peak and no LOUD warning.

APPROVED 442ddc574b9b43c634e817e7be736198

## stills_review.md

# Stills review · 28_time_feels_faster

Reviewed the opening and middle of all 16 beats at phone size (32 stills). The subjects read clearly in all three settings.

- The kite links the child's unfolding summer calendar to the adult's fan of months. The question mark and the two picture tabs are easy to distinguish.
- The five bands and the 50-cell grid are distinct. Frame 687 keeps the adult's entire head and the full grid in view. The gold corner cell stands out in frames 752 and 813.
- The school, bicycle and wave remain distinct together at frame 1312. The repeated storefront and single photo beside four empty mounts make the contrast clear at frame 1683.
- The blank easel, brush, lighthouse and clock are easy to follow. The red kite returns above the painting at frame 1980.

Both ages use generic kit cartoons. Faces stay above the 62–76% caption band. The original frames confirm headroom above the child's cap at frames 6 and 1004. No clipped subjects, visible gaps in the sets or public-figure likenesses appeared in the samples.

The gates reported zero hard failures and one CAPWIDE warning for caption 28 at frame 998. At frame 1004, “ছোটবেলায় সবকিছু নতুন।” fits on one line with clear side margins against the plain teal bench, well below the child's face.

APPROVED 74e385447860ccb428522721853e6dda

## Gates report

# Gates - 28_time_feels_faster

**PASS**: 0 hard, 1 warnings, 0 waived

## Warnings

- CAPWIDE cap28 x1 frames 998-998: 22 chars "ছোটবেলায় সবকিছু নতুন।"

## Notes

- timeline word timings within 0 ms of words.json
