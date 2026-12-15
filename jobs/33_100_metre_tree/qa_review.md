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
