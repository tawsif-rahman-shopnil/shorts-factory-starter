# QA review for job 22

Reviewed all 58 caption samples against the script. The square window, pressure test, corner fracture and closing oval window read clearly at phone size. The outlined captions stay centred and clear of both engineers’ faces. The brief cloud cover at f168 follows the falling aircraft. No unintended clipping, set gaps or real-person likenesses were visible.

The report shows zero hard failures. All 2,534 voice packets and the decoded PCM match the source. The 1,985-frame H.264 yuv420p master runs at 1080×1920 and 30 fps, ending 0.2 frames after the voice. Maximum caption offset was 14.7 ms. Caption order and word counts passed, as did BLACK, FLICKER and STUTTER. Loudness was −18.3 LUFS with a −0.7 dBFS peak.

## SHIMMER review

Checked consecutive frames f855–f918 and f1493–f1517 from the master. All 58 flagged pixel counts matched the report.

| Flagged frames | Count | What moved |
| --- | ---: | --- |
| f856–f867 | 12 | The red gauge needle sweeps clockwise from the low side toward the red band. Each narrow pass briefly covers the pale dial. |
| f876, f878–f891 | 15 | As pressure falls, the needle leaves the red band and sweeps back across the dial. The tick marks and rim stay steady. |
| f903–f916 | 14 | The next pressure rise carries the needle clockwise again. The changes follow the pointer around its fixed hub. |
| f1495, f1497–f1505 | 10 | Four orange stress lines bunch at the square corner, spread apart and draw together again. At f1501 the lines reach their widest separation, accounting for the 362-pixel peak. |
| f1507–f1511, f1514–f1515 | 7 | The lines bunch again, then ease apart in a smaller pulse before the crack. The corner glow follows the pressure and the window edge stays intact. |

The changes track the animated needle and stress lines. The backgrounds and captions remain stable. No repair is needed.

## Gate warning

CAPWIDE cap52 at f1747 — “plane-এর জানালা দিয়ে” fits on one centred line with about 150 px of clearance on each side. Checked at full width and again on the sheet at f1768.

APPROVED dd59ca942d6cf48e3d41867b8330b98e
