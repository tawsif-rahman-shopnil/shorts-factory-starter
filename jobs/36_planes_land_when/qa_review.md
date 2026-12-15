# QA review for 36_planes_land_when

Reviewed all 61 caption samples against the script and checked the flagged frames with their immediate neighbours in the master. The foggy cockpit, touchdown, two guidance beams, instrument bars and final ladder read clearly at phone size. The opening text crosses the dial but remains legible. The cartoon pilot's face stays above the captions.

All hard checks passed. The 1080 × 1920 H.264 yuv420p master runs at 30 fps for 1,868 frames. Its single MP3 stream matches the voice in all 2,384 packets and decoded PCM. The video ends 0.8 frame after the voice. Maximum caption timing error was 16 ms. Loudness was −17.3 LUFS with a −0.3 dBFS peak.

## All 31 SHIMMER warnings

| Frames | Flags | What changed |
| --- | ---: | --- |
| f150–155 | 6 | After touchdown the five hub dots and amber stripe rotate clockwise. The white runway dash moves left behind the wheel. The strut stays steady. |
| f200–213 | 14 | The close-up enlarges the same rotating dots and stripe. The stripe makes a continuous clockwise sweep past the right, bottom and left of the rim. The hub centre stays fixed. |
| f981–984 | 4 | The plane slides up and right into the left circle as it fades in. The thin teal connector extends down toward AUTOLAND. |
| f994–998 | 5 | The terminal and tower slide up and left into the right circle as the second connector extends. The card and lettering remain steady throughout both reveals. |
| f1556 | 1 | As the view moves down the checklist, the bottom outline of the plane and the terminal roof move up across two rows of the 90 × 160 analysis grid. Both outlines remain continuous at playback size. |
| f1645 | 1 | All three green seals expand together. Two pixels per seal change at matching points along their edges. The check marks remain visible. |

The warnings track moving artwork. I found no flicker on fixed surfaces, signs or captions.

## Gate warnings checked in the master

- SIZE at f334–344 and f426–436. The amber and teal transmitters stand out at the threshold, and both beams meet the aircraft nose by f426.
- SIZE at f1200–1228. Both wingtips remain in frame and the tail stays centred over the runway markings.
- CAPFLASH at f797. “এই” is brief at 0.16 s and legible below the dial.
- CAPWIDE at f1690. “কুয়াশায় নিরাপদে নামবেন,” fits on one line with side margins and clears the plane through touchdown.

APPROVED f8c47a465f4eba01fa7d9c45ff677dd6
