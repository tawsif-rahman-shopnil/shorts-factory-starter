# Job 35 QA review

Reviewed all 55 caption frames on the contact sheet and compared each flagged frame with its neighbors in the MP4. The sheet and video hashes match the QA record.

The orange sound wave, cyan opposing wave and white result are easy to follow from the scope to the ear. The steady hum leaves a nearly flat line, while speech and the horn leave visible peaks. The same generic cartoon listener returns at the end with a relaxed expression. Her face stays clear of the captions. I found no unintended clipping, gaps in the set or flickering surfaces.

The script matches the 1–3 word captions in order. The Bengali and English text stays legible at phone size. For the CAPWIDE gate warning at f818, caption 24 “আছে ছোট্ট microphone।” fits on one line with margins on both sides at f818 and f851. At f1768 and f1784 the white trace meets the caption outline, but the lettering and the spike remain clear.

## Hard checks

All seven passed. The 1080 × 1920 H.264 yuv420p master runs at 30 fps for 2,180 frames and ends 0.8 frame after the voice. Its single audio stream matches all 2,782 source packets and the decoded PCM hash. Maximum caption error was 14.7 ms against the 20 ms limit. No black frames, flicker or stutter were detected. Loudness measured −17.3 LUFS with a −0.4 dBFS peak. There was no LOUD warning.

## SHIMMER review

All 91 warnings are accounted for below. I checked the locations of the one-frame changes on the 90 × 160 analysis grid against the moving details in the video. Ranges include both endpoints.

| Frames | Count | What moved |
| --- | ---: | --- |
| f29 | 1 | The orange wave from the AC bends beside the listener’s shoulder on the left of the frame. The wall and shelf stay steady. |
| f269–f272, f317–f324 | 12 | The orange waveform advances as the three rows of air dots bunch and spread beneath it. The grid stays steady. |
| f616–f621 | 6 | The thin vertical cursor sweeps right through the two waves, drawing the white sum. The changed pixels follow the cursor and its markers. |
| f917 | 1 | The incoming orange wave moves across the microphone grille toward the flexing membrane. |
| f972–f981, f1027 | 11 | The orange signal travels from the membrane along the lead into the chip. The board and contacts stay steady. |
| f1191, f1235–f1236, f1238 | 4 | The cyan signal moves through the speaker close-up and across the opening toward the ear. |
| f1300–f1308 | 9 | The gold notes drift above the moving cyan wave and shrink as they reach the ear. |
| f1354–f1359 | 6 | The note outlines pass over the orange and cyan waves as the two traces line up. |
| f1393, f1431, f1433–f1452, f1454–f1460 | 29 | The gold notes cross from the dark cup onto the light ear and shrink away. The changes track their stems and round ends above the nearly flat white line. |
| f1611–f1613 | 3 | The cursor and its colored markers advance over the repeating hum. The white result remains nearly flat. |
| f1933–f1936, f1938–f1940 | 7 | The cursor follows the horn’s decaying peaks. At f1938 and f1939 a single sample also follows the right edge of the orange button as the camera moves. The button keeps its color. |
| f2025 | 1 | The speaker cone pulses and the two colored waves travel toward the white junction before the ear. |
| f2126 | 1 | The headphone rim shifts slightly as the camera pulls back. The listener raises one eyebrow as she smiles. |

APPROVED a3180d4f9bae59baff333715d4ac07d9
