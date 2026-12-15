# QA review for 11_earth_stopped_spinning

Reviewed all 52 caption samples against the script and checked the flagged frames in the final MP4. The tea table, spinning globe, stopwatch, street, storm and wave are easy to follow at phone size. The two cartoon faces stay clear of the captions. The Bengali text, English words and numbers remain legible and in order.

All hard checks passed. The 1080 × 1920 H.264 yuv420p master runs at 30 fps for 1,851 frames and ends 0.6 frames after the voice. The single audio stream matches all 2,363 source packets and the decoded PCM checksum. Maximum caption timing error was 13.3 ms. There were no black frames, flicker or stutter failures.

## SHIMMER warnings

I compared frames 372–376 and located the flagged pixels on the 90 × 160 analysis grid. The globe turns smoothly beneath the caption “surface চলে ঘণ্টায়”. Thin dark outlines and their bright borders move across the same pixels in successive frames. The caption and star field remain steady.

| Frame | Pixels | Finding |
| --- | ---: | --- |
| 373 | 11 | The outlines along eastern Africa, Arabia and Madagascar shift right with the globe. |
| 374 | 14 | The same motion carries the northern and eastern coastlines and the island edge into adjacent pixels. |
| 375 | 20 | The moving coastline and island account for most changes. A few more follow the house window and base as the house moves right. |

The changes follow visible motion. No fixed surface flashes or breaks up. No story correction is needed.

## CAPWIDE warnings from the gates

I checked all three flagged frames in the MP4. Each caption fits on one line.

- **f34, caption 1** — “ঘণ্টায় 1,600 কিলোমিটারেরও” leaves about 5% on each side and sits below the tea table.
- **f1090, caption 32** — “যা যেকোনো ঘূর্ণিঝড়ের” fits over open water below the spiral.
- **f1771, caption 50** — “হাজার কিলোমিটারের বেশি” stays inside both edges and well below the two faces.

APPROVED 821ef457d5ea8291eba2ce22579af24b
