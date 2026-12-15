# 33_100_metre_tree - delivery report

**DELIVERED**: every hard check passed.

- title: পাম্প ছাড়াই গাছের মগডালে জল ওঠে কীভাবে?
- length: 53.6 s, 1608 frames, 1080x1920 h264 yuv420p 30/1

## Hard checks

- AUDIO PASS: 1 audio stream (mp3), 2053/2053 packets identical to the voice, decoded PCM identical (md5 ac0436b038800d7413128e908e89fa2e)
- LENGTH PASS: video 53.6 s vs voice 53.6 s (+0.0 frames)
- SYNC PASS: max 13.3 ms, mean 0.0 ms (limit ±20 ms)
- CAPWORDS, BLACK, FLICKER, STUTTER PASS
- gates: 0 hard
- SEO check PASS: {"title": [40, 48, 49], "caption": 168, "hashtags": 4, "keywords_own": 12, "keywords_merged": 12, "youtube_tags_chars": 327, "youtube_description_bytes": 501}

## Loudness

- -18.3 LUFS integrated, peak -0.4 dBFS

## QA warnings (11), with frames

- SHIMMER f690 (23.00 s): 13 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f691 (23.03 s): 15 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f692 (23.07 s): 16 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f693 (23.10 s): 19 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1242 (41.40 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1243 (41.43 s): 7 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1244 (41.47 s): 11 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1245 (41.50 s): 10 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1246 (41.53 s): 15 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1247 (41.57 s): 17 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not
- SHIMMER f1248 (41.60 s): 19 px (of 90x160) flip for one frame on a still camera - a blink is fine; a wall or a sign is not

## qa_review.md

# QA review — 33_100_metre_tree

I reviewed all 50 caption frames from the finished MP4. The tree and tower comparison reads at phone size. The cyan path is easy to follow from root to leaf, and the close-ups show the next bead taking the place of the one that escapes. The striped straws and final sunlit leaf remain clear behind the outlined captions. I saw no unintended clipping, gaps in the set or obscured text.

All hard checks passed. The 1080 × 1920 H.264 yuv420p video runs for 1,608 frames at 30 fps. Picture and voice both end at 53.600 s. All 2,053 audio packets and the decoded PCM match the voice. Captions preserve the script in order, with one to three words each and a maximum timing error of 13.3 ms.

## All 11 SHIMMER warnings

I compared consecutive frames f689–f694 and f1241–f1249 and located the flagged pixels on the 90 × 160 QA grid.

| Shot | Frame and pixel count | What changed |
| --- | --- | --- |
| replace | f690 (13), f691 (15), f692 (16), f693 (19) | During “উড়ে গেলে,” the top blue bead moves up and right out of view. The flagged pixels follow its dark rim, highlight and blue shading. The pore and remaining beads stay steady. |
| pull | f1242 (10), f1243 (7), f1244 (11), f1245 (10), f1246 (15), f1247 (17), f1248 (19) | On “জল উড়ছে,” the escaping bead shrinks as it rises. The upper cluster of pixels follows that bead and the lower cluster follows the small droplets rising through the opening. |

Both sequences show continuous motion. The guard cells, sky and captions remain stable. No correction is needed.

APPROVED 2760349534e006d0a74ec8af0f13724e

## stills_review.md

# Stills review — 33_100_metre_tree

Reviewed all 24 opening and midpoint stills at 270 × 480 per frame. All 12 beats read at phone size. I also checked the saved gate frames where a camera move or reveal finishes after the midpoint.

| Beats | What reads on screen |
| --- | --- |
| height, nopump | The low angle establishes the trunk’s height. Frame 160 shows the whole tree beside the tower. By 269 the crossed heart and pump sit on opposite sides of the wood, clear of the caption. |
| route, pores | The cyan path leads from the wet root to the forked vein. At 420 the leaf tip extends past the right edge as the camera moves in. The fork stays visible, and a single pore fills the upper frame at 553. |
| vapour, replace | Cyan droplets stand out against the sky at 608. The dark rim identifies the next bead at 725 and still distinguishes it at the opening at 796. |
| cohesion, vessels | The touching beads form a curved chain at 937. At 990 the same blue line connects the root and top leaf in one view. |
| column, pull | The broad dark hair contrasts with the fine tubes at 1049. The bead column stands out at 1118 and leads directly to the open pore and escaping droplets at 1263. |
| straws, canopy | The central striped straw stands above the rows at 1404. The return to the wet root at 1480 and sunlit fork at 1541 makes the closing connection clear. |

The outlined captions remain legible. No faces, people or public figures appear. The close-ups keep the important details in view. I found no unintended clipping or gaps in the set. The gates report lists zero hard failures, warnings or waivers.

APPROVED 30f61c65625a175890cdd2fb3af4006b

## Gates report

# Gates - 33_100_metre_tree

**PASS**: 0 hard, 0 warnings, 0 waived

## Notes

- timeline word timings within 0 ms of words.json
