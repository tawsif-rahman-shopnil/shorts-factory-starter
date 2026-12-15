# 03_soldier_kept_fighting - delivery report

**DELIVERED**: every hard check passed.

- title: War শেষ, কিন্তু 29 বছর ধরে লড়ে গেলেন | Hiroo Onoda
- length: 71.6 s, 2148 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2742/2742 packets identical to the voice, decoded PCM identical (md5 23a1a415c6fd7b85e329e6b7704f7908)
- LENGTH PASS: video 71.6 s vs voice 71.6 s (+0.0 frames)
- SYNC PASS: max 14.3 ms, mean 1.0 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [51, 48, 54], "caption": 256, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 277, "youtube_description_bytes": 595}

## Loudness

- -17.6 LUFS integrated, peak -0.2 dBFS

## QA warnings (2), with frames

- SHIMMER f614 (20.47 s): 27 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1868 (62.27 s): 8 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review - 03_soldier_kept_fighting

Runner checks: PASS, 0 hard failures, 2 warnings.
- AUDIO: 2742/2742 packets identical, PCM md5 matches the voice (rule 1/2 held).
- LENGTH: 2148 frames, +0.0 frames vs voice.
- SYNC: max 14.3 ms, mean 1.0 ms (limit 20).
- LOUD: -17.6 LUFS, peak -0.2 dBFS (the voice untouched, as delivered).

## Contact sheet (63 captions)
- Captions are in Bengali script with English words/digits kept as written ("World War 2", "1945 সালে।", "Japan-এর এক officer।", "Lubang Island-এ", "29 বছর।"), 1-3 words each, in order, centred near 70 % height, kit style.
- No face sits under a caption band at any sheet frame; characters are generic kit cartoons (cap soldier, straw-hat traveller, grey-haired commander). Real people (Hiroo Onoda, Norio Suzuki) appear only as text signs - rule 7 held.
- No holes in the set, no clipping, no black frames. Each beat reads at phone size: dates on red/blue signs, "NEVER SURRENDER" / "WAR IS OVER" signs, TV and moon landing for the 1960s, the 29 YEARS banner at the end.
- Minor note: f581-615 ("War শেষ হল। / প্লেন থেকে leaflet") is a wide of treetops with the plane small at the top; it reads, though weaker than other beats. Not a defect.

## Warnings explained
- SHIMMER f614 (27 px): leaflet-plane shot, frames 612-615 just before the cut at f616 to the soldier close-up. The flip is the plane prop moving across the treetops/sky edge - moving object, not a static wall or sign flicker. Acceptable.
- SHIMMER f1868 (8 px): two-shot of the soldier and commander ("পড়ে শোনালেন।"), frames 1866-1870. The change is the commander's talking mouth and arm gesture - equivalent to a blink. Walls, trees and props are stable. Acceptable.

APPROVED 2dfd36cea3598c5edbff2334a4962e65

## stills_review.md

# Stills review - 03_soldier_kept_fighting

Sheet: `stills_sheet.jpg` (36 frames, the opening and middle of each beat), with full-size probe frames checked in
`work/03_soldier_kept_fighting/gates/probe/` (p00404, p00561, p00562, p00616, p01281, p01669).
Gates: PASS, 0 hard failures.

## Per beat
- **hook** (6, 53): the street party with bunting and a cheering generic crowd; the red "1945" banner reads clearly at mid.
- **alone** (113, 168): a close shot of the soldier alone in the jungle with his rifle. His face is high and the caption sits on his chest.
- **officer** (235, 285): the soldier in front of the "HIROO ONODA" name board. The real name appears only as text, and the character is a generic kit cartoon. The gates' EDGE warning (frames 230-308) is a figure at the far left edge; it is not the subject.
- **island** (347, 404): shore and jungle edge, with the soldier walking in, seen from behind. Checked at full size: the board says **1944**, as the script does (the downscaled sheet makes it look like 1945). The back of his head sits just above the caption band; no face is under it.
- **order** (474, 515): the HQ desk, the generic grey-haired commander pointing, the soldier, and a clear "NEVER SURRENDER" card.
- **leaflets** (568, 637): the opening is a low-angle shot of the empty sky over the trees ("War শেষ হল।"). The plane's path passes the shot target at about 20.3 s (x = X_J + 24(t - PLANE_T), y = 15), so it flies through frame centre before the cut on "leaflet". The opening is a deliberate quiet beat, not a missing subject. At mid there is a clear surprised close-up of the soldier.
- **trick** (719, 774): the soldier with arms crossed and a suspicious look. The leaflet is visible at the opening.
- **years** (841, 916): the soldiers by the hide, smaller in frame but readable as a group that is thinning out. The EDGE warning (frames 836-922) is a companion at the right edge.
- **decades** (1004, 1045): the town street, then a clear "1960s" sign on the shop.
- **world** (1098, 1155): a generic family on the sofa, then the TV set showing colour bars, with a kid in the foreground.
- **holdout** (1225, 1281): the soldier on patrol in profile. Checked at full size: the cap is a profile view with no clipping, and his face is high.
- **traveller** (1350, 1435): a generic backpacker in a boater hat under the "1974" board. He is not a likeness of anyone.
- **condition** (1532, 1575): a clear two-shot, with both faces above the band.
- **commander** (1631, 1669): a close shot of the soldier, then an over-the-shoulder shot with the thought bubble of a generic officer. The traveller is cut at the right edge as a foreground over-the-shoulder element (EDGE warning, frames 1650-1712). His face is still readable and he is not the subject. Acceptable.
- **return** (1720, 1764): the grey-haired commander, a generic cartoon, walking in large in frame. HEADROOM warning at frames 1754-1766: his head touches the top for a few frames during the walk-in; minor. At 1764 the caption "তাঁর পুরোনো commander-কে" wraps to two lines (the known CAPWIDE warning); the words are unchanged.
- **reading** (1820, 1869): the commander reads the order to the soldier; a clear two-shot.
- **rifle** (1931, 1964): a close shot of the soldier with the rifle, then the rifle lowered.
- **ending** (2010, 2076): a wide two-shot in the jungle.

## Checks
- Every beat reads at phone size and has one clear subject.
- No face sits under the caption band (0.62-0.76) while a caption shows.
- No clipping through bodies or props, and no hole or void in any set.
- All people are generic kit cartoons. The real names (Hiroo Onoda and the others) appear only as on-screen text.
- Gates warnings (EDGE, HEADROOM, CAPWIDE) are listed above with their frames. They are minor and accepted.

APPROVED e1f9b2b984b3ae7ba435b8603de7d682

## Gates report

# Gates - 03_soldier_kept_fighting

**PASS**: 0 hard, 120 warnings, 0 waived

## Warnings

- CAPWIDE cap50 x1 frames 1738-1738: 24 chars "তাঁর পুরোনো commander-কে"
- EDGE commander1 x32 frames 1650-1712: youngman face cut by the frame edge
- EDGE officer0 x40 frames 230-308: jpm2 face cut by the frame edge
- EDGE years0 x44 frames 836-922: jpm1 face cut by the frame edge
- HEADROOM return0 x3 frames 1754-1766: jpm2 head top touches the frame top (y=0.95)

## Notes

- timeline word timings within 0 ms of words.json
