## Story

`studio/src/videos/21_indian_trains_have`

## Kit

Use `studio/src/engine/kits/india` and the Indian cast. Reuse the field, trees and chai stall colours from Azamgarh. Adapt the rail bed, canopy and coach window geometry from `kits/japan` for an unnamed Indian station. Keep flat toon surfaces, dark warm outlines and Lite light throughout.

- `platform` — cream canopy, shaded paving and a clear sightline down the track. One yellow platform post gives us a fixed reference as the last coach passes.
- `line` — open track through fields, with enough ground and rails for the full train and the following engine. Use the same curve in daylight and at night.
- `cab` — driver's seat, low console and a broad front window overlooking the same fields.

The blue train travels screen right. Only its true rear carries the yellow X, a small LV board beside it and a lamp. Keep all three on the same coach through the separation. A maroon coach shows the white paint variant once. The following locomotive is orange.

Cut on `S(beat)` via `shotAt(f).name`. Ease moves onto `w(beat, word)` and keep a little drift through pauses. At 1080×1920 and 30 fps, keep faces and key details above the 62–76% caption band. Use the kit captions at 70% with 1–3 exact script words in order. Leave the full width clear for captions 7, 15 and 24 starting at frames 312, 679 and 1073.

## Hook

Open just behind a moving blue coach. The rails stream away beneath a huge painted X. In the first two seconds push up the rear panel until the yellow brushstrokes fill the upper half of the frame. Keep both diagonals readable as the narrator names the colours.

## Beats

- [hook] 0.000-3.160 s "Train-এর শেষ কামরায়" - Track the blue tail from the platform and push in on the yellow X on “হলুদ”.
- [white] 3.160-6.800 s "X… এটা সাজানোর" - Match the diagonals to a white X on a maroon rear panel. Ease sideways so the viewer sees the paint travel with the coach.
- [passenger] 6.800-10.400 s "এটা হাজারো মানুষের" - Track alongside one window of the blue train. A seated passenger looks up into the light on “প্রাণ”.
- [question] 10.400-15.120 s "আপনি হাজারবার দেখেছেন।" - A commuter on the platform follows the passing tail with her eyes. Push in as one brow lifts on “কেন?”
- [last] 15.120-19.600 s "এই X মানে:" - Start square on the yellow X. Pull back along the line to reveal the coaches ahead and empty rails behind it on “শেষ coach।”
- [running] 19.600-22.640 s "এবার ভাবুন, একটা" - From high over the fields follow the intact blue train round the curve. Ease down toward its middle as it gathers speed.
- [split] 22.640-25.680 s "হঠাৎ মাঝখানের coupling" - Track beside the join between two coaches. Centre the coupling above the captions and let a sliver of daylight widen between its halves on “খুলে”.
- [front] 25.680-28.720 s "সামনের অংশ এগিয়ে" - Follow the front section moving right. Its newly exposed plain coach end draws away past a trackside tree.
- [rear] 28.720-32.023 s "পেছনের কয়েকটা coach" - From the same tree drift back along the detached rear coaches as they coast to rest. The yellow X is still on the very last one.
- [driver] 32.023-35.760 s "Driver হয়তো টেরই" - Inside the cab the driver keeps his eyes forward. Push in gently as fields slide past the window and his expression stays calm.
- [watch] 35.760-41.320 s "কিন্তু station-এ দাঁড়িয়ে" - At the platform post a railway worker watches the windows go by. Arc to his profile as his gaze follows the last coach on “শেষটা”.
- [marked] 41.320-44.320 s "X চোখে পড়ল?" - Show the normal pass from the worker’s viewpoint. The yellow X crosses beside the post, fully visible against blue.
- [clear] 44.320-47.680 s "ঠিক আছে, পুরো" - Widen down the platform as the marked rear clears the post. Follow the uninterrupted stretch of empty track it leaves behind.
- [missing] 47.680-51.200 s "X নেই? Alert!" - Replay the marked shot from the identical angle with the separated front section. Push into the blank panel where the X should be on “Alert!”
- [stranded] 51.200-54.560 s "মানে কিছু coach" - Return to the tree in the fields. Pull back from the stationary yellow X to show the short group of coaches left on the line.
- [stop] 54.560-59.560 s "তখনই পরের train" - Track the orange locomotive as it slows to a stop. Rise on “ধাক্কা” to show the long clear gap between its nose and the stranded tail.
- [letters] 59.560-62.560 s "X-এর সঙ্গে থাকে" - On the blue rear panel slide from the yellow stroke to the adjacent board. Land close enough to read both letters on “LV”.
- [vehicle] 62.560-66.480 s "একটা board, মানে" - Pull back from the board to frame the entire rear face on “Last Vehicle।” Keep LV legible with open rails below it.
- [lamp] 66.480-71.360 s "আর রাতে জ্বলে" - Cut to the same tail at night. Push toward the red lamp and ease its glow up and down on “দপদপ” while the rest of the frame stays evenly lit.
- [guard] 71.360-76.560 s "একটা সাধারণ চিহ্ন…" - Echo the opening X at night on an intact train. Rise and pull back to reveal the lit windows curving away ahead on “পুরো train-কে।” Keep the red point in view to the end.

## People

All four are generic Indian kit cartoons with white ball heads, tapered brows and dark ink limbs. Give each a fixed seed and ease gaze changes with `gz()`. The narrator stays off screen.

- `gramin2` — seated passenger with grey hair, glasses and a dark vest, framed in a single clear window.
- `gramin3` — commuter in a teal saree with a bun, standing back from the platform edge.
- `gramin1` — moustached driver in pale blue, seated facing forward in the cab.
- `babu` — railway worker with glasses, a square jaw and tan jacket, stationed beside the yellow post.
