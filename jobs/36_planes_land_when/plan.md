## Story

`studio/src/videos/36_planes_land_when`

## Kit

Use `studio/src/engine/kits/india` and its Indian cast. Adapt the plain façades from `indiaData.ts` for the distant Delhi skyline. Add three rooms in the same flat toon style with warm dark outlines and Lite winter daylight.

- `cockpit` — Navy window frame around a bank of moving grey fog, pilot seat, yoke and one large black instrument with a fixed white aircraft mark.
- `runway` — Long strip of charcoal pavement, white centre dashes, paired edge lights, a terminal marked DELHI and a layered fog bank. Adapt the curved fuselage and swept wing shapes from `22_airplane_windows_never` for one cream twinjet with a red tail and working wheels.
- `model` — A tabletop version of the same runway and jet, with an ILS nameplate and a clip for illustrated cards. Teal tracks left and right, amber tracks height. Use these colours on the dial too. Show beams and ladder rungs only in the model so the pilot's view stays opaque.

Cut on `S(beat)` via `shotAt(f).name`, including every room change. Land eased pushes and pull-backs on `w(beat, word)` and keep a slight drift between moves. Frame the face and key details above 62% of the portrait frame. Reserve 62–76% for the exact 1–3 word captions centred at 70% in Archivo Black and Noto Sans Bengali 900. Keep the full width clear for CAPWIDE 56, “কুয়াশায় নিরাপদে নামবেন,” at 56.347–58.000 s (frames 1690–1739 at 30 fps).

## Hook

Open inside the windscreen frame. Fog slides past the glass where the runway should be. Pull back on “Pilot” to catch the pilot in profile searching the blank window. By “না।” the eyes drop to the one bright dial. Cut on “তবুও” to wheels about to meet the runway.

## Beats

- [fog] 0.000-3.440 s "ঘন কুয়াশা।" - Cockpit. Follow the pilot's gaze from the featureless windscreen down to the instrument, keeping the whole head in view.
- [wheels] 3.440-7.160 s "তবুও plane নিরাপদে" - Runway. Track the main wheels out of the fog. They settle and spin on “নেমে যায়।” Push into the turning hub through “কীভাবে?” for a circular match cut.
- [ils] 7.160-11.120 s "ILS, মানে Instrument" - Model. Match the hub to a round ILS badge. Pull back to reveal the nameplate beneath it, one engraved line at a time on “Instrument”, “Landing” and “System।”
- [beams] 11.120-14.560 s "Runway-র কাছ থেকে" - Model. Start beside the runway. On “দুটো” two coloured traces grow from the ground toward the approaching jet. Rise with them until the pair meet at its nose.
- [centre] 14.560-19.840 s "একটা বলে দেয়:" - Model, overhead. Follow the red tail along the teal extension of the runway stripe. Its nose lines up on “মাঝ”. Light the left and right scale ticks in turn on “বাঁয়ে” and “ডানে।” while the jet holds centre.
- [slope] 19.840-25.184 s "আরেকটা বলে দেয়:" - Model, side view. Track the same jet smoothly down the amber diagonal. Highlight the tick above its path on “উঁচুতে” and the one below on “নিচে।” Keep the runway end in view.
- [dial] 25.184-30.640 s "Cockpit-এর instrument" - Cockpit. Push straight onto the dial. A vertical teal bar slides sideways and a horizontal amber bar slides down. On “দেখায়,” both meet the fixed mark. Tilt along the scale so the ticks recede like steps on “সিঁড়ি।”
- [autoland] 30.640-35.320 s "এবার আরও এক ধাপ।" - Model. Match a scale mark to the rim of a display card. Pull back as its jet and airport symbols line up on their spoken words. The autoland label beneath the pair lights up as the narrator names it.
- [rollout] 35.320-40.960 s "Plane নিজেই সেই" - Runway. Follow the jet from a low rear quarter as it descends. Main tyres touch on “ছোঁয়,” and start turning. Ease behind the tail as the nose lowers and the white dashes run straight under the fuselage on “সোজা”.
- [watch] 40.960-44.880 s "Pilot পুরো সময়" - Cockpit. Push toward the pilot scanning the dial and glass on “নজর”. Widen enough to include the hand poised beside the yoke on “দরকার হলে”. The pilot stays ready throughout.
- [delhi] 44.880-49.360 s "Delhi-র মতো শহরে," - Runway. Frame the red tail against the DELHI terminal lettering. Track the jet rolling past the edge lights as winter fog softens the distant roofs.
- [three] 49.360-53.040 s "তবে এর জন্য" - Model. Travel along one clipped checklist, bringing its jet, airport and pilot headset into focus in spoken order. Each has its own empty seal outline.
- [certification] 53.040-56.347 s "তিনজনেরই বিশেষ" - Model. Cut square onto the checklist to show all three outlines together. All three earn a green seal on “certification”. Push into the little red-tailed jet on “তাই পরের বার”.
- [ladder] 56.347-62.240 s "কুয়াশায় নিরাপদে নামবেন," - Model. Match the icon to the jet settling onto the runway in fog. On “জানবেন,” pull up and back to retrace its approach. Teal edges and amber crossbars reveal one sloping ladder climbing into the mist behind it. Land the last rung on “সিঁড়ি।” and drift through the final 0.240 s.

## People

- `pilot` — The only visible person. Use a generic adult Indian kit cartoon based on `gramin4`, with a white ball head, dark swept hair, wedge brows, navy uniform and headset. Keep the same seated pose and fixed seed in both shots. Ease the eye-line with `gz()` between glass and dial. The checklist uses the headset as the pilot's symbol. The narrator and viewer stay off screen. No real likenesses.
