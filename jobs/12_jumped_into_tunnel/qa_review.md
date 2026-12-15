# QA review for 12_jumped_into_tunnel

Reviewed all 56 caption samples and checked each of the 76 SHIMMER warnings against the preceding and following frames in the MP4. The green entrance, gold centre markers and violet exit make the trip easy to follow. The dial and stopwatch readings are clear. The captions stay clear of faces. At f343 and f1757 they cross the stand icons, leaving the tunnel and its traveller visible.

All 126 script words appear in order in groups of one to three. The maximum caption timing error was 13.7 ms. The three CAPWIDE warnings fit on screen. At f719 the line sits below the speedometer, at f828 the text wraps cleanly to two lines, and at f1272 the line fits over open sky.

## SHIMMER review

The camera follows the jumper while the shaft moves up behind him. A thin depth mark can cross a sampled pixel in one frame, leaving blue on both neighbouring frames. I checked the motion at the detector's 90 × 160 resolution and in consecutive colour frames.

| Frames | Count | What changed |
| --- | ---: | --- |
| f652–654 | 3 | The jumper narrows his eyes and folds his arms. The changes follow his eyes and hands across the vest. |
| f679 | 1 | He opens his eyes and uncrosses his arms. Three peripheral pixels follow passing depth marks. |
| f708–709, f711–717 | 9 | The blue and gold marks climb about two sampled pixels per frame on both sides. A few changes follow the raised hands and face. |
| f946–957 | 12 | The marks climb about three sampled pixels per frame as the jumper glances left. The shaft edges stay continuous. |
| f982–991 | 10 | The side marks scroll past the paired gold pointers as the jumper reaches the centre. The pointers remain solid. |
| f1072, f1074–1095 | 23 | All changes occur along the two sides. Even at the peak of 243 pixels at f1076, the marks advance together by about three sampled pixels per frame. The jumper and upward arrow remain steady. |
| f1165–1178 | 14 | The marks and rock seams move upward together in the wider view. The marks advance about two sampled pixels per frame. |
| f1240 | 1 | Seven pixels follow the slowing side marks, now moving about one sampled pixel per frame. |
| f1696–1698 | 3 | The jumper opens both arms and changes expression at the far rim. The ledges remain steady behind his hands. |

No stationary wall, sign or caption flickered. The report records zero hard failures and no loudness warning. The 1080 × 1920 H.264 yuv420p master runs at 30 fps for 2,024 frames and ends 0.8 frames after the voice. All 2,583 audio packets and the decoded PCM match the source.

APPROVED 9c84c48e756b8bdc84817077dd71d69e
