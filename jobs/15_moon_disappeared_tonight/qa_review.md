# Job 15 QA review

I reviewed all 55 caption samples and compared each flagged frame with its neighbors in the MP4. The Moon disappears against the same stars, the empty cradle makes its absence clear, and the final ruler shows the marker reaching 4 cm. The child and scientist are generic cartoons. Their faces and the crab’s eyes stay clear of the captions.

The 55 captions preserve all 133 script words in order, with one to three words per caption. The two CAPWIDE warnings at f1197 (“Scientist-রা মনে করেন,”) and f1274 (“চাঁদ Earth-এর axis-এর”) both fit on one line with space on either side. I checked their first, middle and last frames.

## All 66 SHIMMER warnings

| Frames | Count | What changes |
| --- | ---: | --- |
| f761–769, f780–785, f795, f798–800 | 19 | The white foam ring moves up and down the post while thin reflections slide across the water. Both reference bars stay visible. |
| f770, f789 | 2 | Along with the moving water, a thin dark edge briefly appears on the second upper tick at f770 and the top tick at f789. The ticks remain solid and readable at phone size. |
| f1062–1064 | 3 | A pale oval reflection moves right across the water at the bottom of the frame. The crab and rock stay steady. |
| f1459–1497, f1500–1502 | 42 | Coastlines and bright highlights sweep across the rapidly spinning globe. The empty ring, tilt scale, base and backdrop stay steady. |

I checked the full tide-gauge shot from f701 through f801. The turquoise surface remains visible throughout, including both intervals where it disappeared in the earlier render. The brief tick-edge changes do not obscure the waterline or the scale.

## Technical checks

The MP4 and sheet hashes match the QA report data. All hard checks passed. The 1080 × 1920 H.264 yuv420p video runs at 30 fps for 2,132 frames and ends 0.8 frames after the voice. The single audio stream matches all 2,721 source packets and the decoded PCM. Maximum caption timing error is 15.7 ms. Loudness is −16.5 LUFS with a −0.3 dBFS peak and no LOUD warning.

APPROVED 3a3bbb82ed59b819864276f7537a3020
