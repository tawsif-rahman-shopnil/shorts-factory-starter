# 24_mars_red_scientists - delivery report

**DELIVERED**: every hard check passed.

- title: মঙ্গল গ্রহ লাল কেন? ২০২৫ সালের গবেষণা কী বলছে? | Mars
- length: 68.0 s, 2040 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2605/2605 packets identical to the voice, decoded PCM identical (md5 64e614d1c908e787f953d507b794d562)
- LENGTH PASS: video 68.0 s vs voice 68.0 s (+0.0 frames)
- SYNC PASS: max 16.7 ms, mean -2.6 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [53, 54, 60], "caption": 155, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 295, "youtube_description_bytes": 483}

## Loudness

- -17.6 LUFS integrated, peak -0.4 dBFS

## QA warnings (2), with frames

- SHIMMER f920 (30.67 s): 20 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1140 (38.00 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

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

## stills_review.md

# Job 24 stills review

Reviewed all 30 opening and middle stills at 270 × 480 per frame. All 15 beats have a clear subject. The desk, pages and lab fill the background without visible gaps. Close-ups crop the surrounding page or scenery while keeping the featured detail in view.

- **Textbook through oxide** — The crater resolves into Mars. The 2025 inset leads into individual grains, and the pointers distinguish iron from the red oxide coating.
- **Hematite and dry formation** — The entire “hematite” label fits at frame 586. The crossed droplet, hourglass and time marks are all visible at 730.
- **Spacecraft through candidate** — Both generic cartoon researchers have space around their heads at 800 and 861. Their faces sit well above the 62–76% caption band. The cut to the monitor at 886 clears both faces. The solid orange and dashed blue traces are distinct at 981. The question mark and full “ferrihydrite” label fit at 1186.
- **Cold water through sample** — Blue water stands out against the red grains. The basin and extended time scale retain their question marks. Mars, the vial, Earth and the microscope all fit at 1614 and 1696.
- **Return to Mars** — The textbook craters are recognizable again at 1855. The blue ripple picks out the same crater at 1933, and the final question mark keeps the wet past hypothetical.

The gates reported zero hard failures and four warnings. CAPWIDE at frames 254, 506 and 1270 leaves visible margins on both sides of each caption. CAPFLASH at frame 1034 flags “ফল?” for its 0.16 s duration. It is unobstructed against the dark display. The original caption timing is unchanged.

APPROVED 7753168465ad4aab03c4ef2a35d36c08

## Gates report

# Gates - 24_mars_red_scientists

**PASS**: 0 hard, 4 warnings, 0 waived

## Warnings

- CAPFLASH cap29 x1 frames 1034-1034: "ফল?" on screen 0.16 s
- CAPWIDE cap13 x1 frames 506-506: 21 chars "দীর্ঘদিন scientist-রা"
- CAPWIDE cap37 x1 frames 1270-1270: 23 chars "ঠান্ডা জলের উপস্থিতিতে।"
- CAPWIDE cap6 x1 frames 254-254: 22 chars "গল্পটা আরেকটু অন্যরকম।"

## Notes

- timeline word timings within 0 ms of words.json
