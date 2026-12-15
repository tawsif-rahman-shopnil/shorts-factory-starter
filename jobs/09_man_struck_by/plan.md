# Plan - 09_man_struck_by

Voice 80.96 s, 119 words, 62 captions, aligner `elevenlabs_tts`, hard checks PASS. Beat times below are the start of each
beat's first word (from `words.json`); the last beat runs to the end of the voice.

## Story

`09_man_struck_by`

## Kit

- No existing kit has a forest national park (grocery is a shop, downtown a 1930s city block, india and japan are elsewhere),
  so this story builds a **park set** in `set.tsx`, in the kit style (flat toon materials, dark ink outlines `#241726`,
  orange/teal palette, procedural textures). Reuse from `kits/downtown` where it fits: the `Car` (a ranger-green body,
  driver seat, wheel spin) and road pieces for the mountain road; a museum-style hall for the exhibition.
- Hero props (the brightest, most detailed things): **the lightning bolt** (a thick, zig-zag, glowing yellow-white toon bolt
  with an ink outline and a short white flash, reused for every strike) and **the ranger hat** (wide-brimmed tan
  campaign hat; whole, then scorched with a black singe and a small burnt hole for [hat]).
- A running device: a **strike counter** in the world, a wooden ranger-station board with seven empty bolt slots; one slot
  lights up per strike (1 in [tower]… 7 in [fishing]). Its only text: the years as written in the script.
- Rooms (a room change is always a camera cut; export `sceneOf`):
  1. `meadow`: a wide grassy park field under a dark storm sky with many small people having picnics and walking (hook).
  2. `tower`: a wooden fire watchtower on a ridge above rolling blue forested hills; a small cabin on top with windows and a
     railing. Hills, trees and sky built out past every camera view (VOID).
  3. `road`: a winding mountain road through pine forest; the green ranger `Car` drives along it; an interior angle through
     the windscreen.
  4. `trail`: a forest path outside a small log ranger station (porch, a bench, a water bucket by the door, the strike-counter
     board on the wall); a park sign `SHENANDOAH NATIONAL PARK`.
  5. `lake`: a calm lake with a small wooden dock, reeds, pine shore, a fishing rod.
  6. `exhibit`: a calm exhibition hall; a wall banner `GUINNESS WORLD RECORDS`; a glass case on a plinth holding the
     scorched ranger hat; a small plaque.
  7. `sky`: big toon storm clouds seen from below; used for the ending and as a quick insert.
- Text cards in the world (only words/numbers from the script): year cards `1942`, `1969`, `1970`, `1972`, `1973`, `1976`,
  `1977` (on the counter board slots, flipping onto it as each year is spoken); a name tag `ROY SULLIVAN`; a map pin `AMERICA`;
  the park sign `SHENANDOAH NATIONAL PARK`; a `RANGER` badge; the banner `GUINNESS WORLD RECORDS`; a big `7` on the counter.
- Lite light (`08_PREMIUM_LIGHT.md`): cool teal-blue storm light outdoors with warm orange accents (the ranger's tan hat,
  cabin windows, car lights); each strike a 2-3 frame white flash with a warm afterglow (no full-frame flicker loops, the
  FLICKER/SHIMMER checks matter: one bright frame per strike, then a soft decay). The exhibition hall is calm and cool with one
  warm spot on the hat case. Warm vs teal throughout.

## Hook

0.00-3.52 s: a wide stormy meadow full of little cartoon people with umbrellas and picnic blankets, the camera creeping in
from high. A bolt drops far away on a lone tree on "বাজ" (one soft flash), and nobody even looks up: the odds are tiny. The
crowd stays small and low in the frame below the caption band or high above it (no face in 0.62-0.76 of the height). Hard cut
on "এই" to one man standing alone ([seven]).

## Beats

- [hook] 0.00-3.52 s "কারও গায়ে বাজ পড়ার সম্ভাবনা খুব কম।" - meadow, storm: a crowd of tiny people, the bolt strikes a far tree on w(hook,বাজ); slow creep-in; people shrug and carry on on w(hook,কম।).
- [seven] 3.52-6.88 s "এই মানুষটার গায়ে বাজ পড়েছিল… সাতবার।" - trail: the ranger alone in a clearing, camera pushes in on w(seven,মানুষটার); a bolt hits him on w(seven,বাজ) (flash, cartoon smoke, hat hops off his head); the counter board's seven slots all flash lit at once on w(seven,সাতবার।), then go dark again (tease).
- [ranger] 6.88-12.88 s "Roy Sullivan, America-র Shenandoah National Park-এর ranger।" - trail: name tag `ROY SULLIVAN` on w(ranger,Roy); a map pin `AMERICA` on w(ranger,America-র); camera travels past the park sign `SHENANDOAH NATIONAL PARK` on w(ranger,Shenandoah) to the ranger on the station porch, who straightens his hat and taps his `RANGER` badge on w(ranger,ranger।).
- [tower] 12.88-17.68 s "1942: প্রথমবার। একটা watchtower-এ ছিলেন," - tower: year card `1942` flips onto counter slot 1 on w(tower,1942:); crane up the fire watchtower on w(tower,watchtower-এ) to the cabin on top, the ranger at the railing looking at the dark sky, clouds rolling in.
- [foot] 17.68-21.60 s "বাজ পা দিয়ে বেরিয়ে গেল, নখ উড়ে গেল।" - tower: the bolt hits the cabin roof on w(foot,বাজ); a zig-zag glow travels down to his boot on w(foot,পা) and out through the floor (flash); his boot smokes and a tiny toenail pings away like a spark on w(foot,নখ) (cartoon, non-graphic); counter slot 1 lights.
- [car] 21.60-24.88 s "1969: দ্বিতীয়বার।" - road: year card `1969` on slot 2 on w(car,1969:); the green ranger car winds along the mountain road under a storm, camera tracks beside it; the bolt hits the car on w(car,দ্বিতীয়বার।); slot 2 lights.
- [brows] 24.88-28.24 s "গাড়ি চালাচ্ছিলেন। ভুরু পুড়ে গেল।" - road, through the windscreen: the ranger grips the wheel on w(brows,গাড়ি); push-in to his face (high in frame, above the caption band); his eyebrows puff into two little smoke curls and vanish on w(brows,ভুরু), `shock` face.
- [shoulder] 28.24-32.19 s "1970: তৃতীয়বার। কাঁধ পুড়ল।" - trail, by the station: year card `1970` on slot 3 on w(shoulder,1970:); the ranger walks the path, the bolt hits on w(shoulder,তৃতীয়বার।); a smoke puff rises off his shoulder and he pats it out on w(shoulder,কাঁধ); slot 3 lights.
- [hair] 32.19-37.20 s "1972: চতুর্থবার। চুল পুড়ে গেল।" - trail, station porch: year card `1972` on slot 4 on w(hair,1972:); bolt on w(hair,চতুর্থবার।); his hat lifts off on a puff, his hair is a small frizzed smoking tuft on w(hair,চুল); he jams the hat back on; slot 4 lights.
- [fear] 37.20-39.92 s "এবার Roy ভয় পেতে শুরু করলেন।" - trail: the ranger glances up at the sky with `worried`, then `gz()` snaps to the clouds on w(fear,ভয়); he backs a step toward the station (fixed seed).
- [bucket] 39.92-43.52 s "সবসময় সঙ্গে এক বালতি জল রাখতেন।" - trail: camera travels with him; he picks up the water bucket by the door on w(bucket,বালতি) and walks with it at his side, water sloshing on w(bucket,জল) (the bucket stays with him in later beats).
- [fifth] 43.52-46.56 s "1973: পঞ্চমবার।" - trail: year card `1973` on slot 5 on w(fifth,1973:); bolt hits on w(fifth,পঞ্চমবার।), hat flies, he dumps the bucket over his own head (cartoon splash); slot 5 lights.
- [cloud] 46.56-51.36 s "বলা হয়, তিনি দেখছিলেন একটা মেঘ যেন তাঁর পিছু নিচ্ছে।" - trail, wide: a single small dark cloud hangs over him; he walks left, the cloud drifts left after him on w(cloud,মেঘ); he stops and looks up, the cloud stops too on w(cloud,পিছু), camera rises to frame both (his face kept above or below the caption band).
- [sixth] 51.36-54.56 s "1976: ষষ্ঠবার।" - trail, bucket in hand: year card `1976` on slot 6 on w(sixth,1976:); bolt on w(sixth,ষষ্ঠবার।); a smoke puff, he stands blinking; slot 6 lights.
- [fishing] 54.56-59.44 s "1977: সপ্তমবার। মাছ ধরার সময়।" - lake: year card `1977` on slot 7 on w(fishing,1977:); the ranger sits on the dock with a rod, bucket beside him; camera drifts along the dock on w(fishing,মাছ); the bolt lands on w(fishing,সময়।), the fishing line glows, a fish leaps; slot 7 lights.
- [survived] 59.44-64.40 s "সাতবার বাজ। আর সাতবারই তিনি বেঁচে গেলেন।" - trail: the counter board, all seven bolts lit, a big `7` on w(survived,সাতবার); a continuous pull-back to the ranger beside it, a bit sooty, hat askew, who gives a `grin` and thumbs-up on w(survived,বেঁচে) (gesture ends before the next cut).
- [record] 64.40-67.12 s "Guinness World Records আজও তাঁকে" - exhibit: the banner `GUINNESS WORLD RECORDS` on w(record,Guinness), slow push across the hall.
- [title] 67.12-70.80 s "সবচেয়ে বেশিবার বাজ থেকে বেঁচে ফেরা মানুষ হিসেবে মানে।" - exhibit: a framed record certificate on the wall with a cartoon bolt and the name `ROY SULLIVAN`; a gold seal stamps on w(title,মানে।); the seven bolt icons glow along its edge on w(title,বেশিবার).
- [hat] 70.80-76.28 s "তাঁর বাজে পোড়া ranger hat, Guinness-এর exhibition-এ দেখানো হয়েছে।" - exhibit: push-in to the glass case on w(hat,ranger) to the scorched ranger hat on its stand (warm spot, the hero prop, fully visible, case glass not splitting it); pull back on w(hat,exhibition-এ) to show the case among visitors (generic cartoons, faces kept out of the caption band).
- [ending] 76.28-80.96 s "আকাশ তাঁকে সাতবার বেছে নিয়েছিল… আর সাতবারই হেরে গেছে।" - sky then lake: big storm clouds from below, seven bolts flicker one after another in a slow fan (each a single soft flash, never a strobe) on w(ending,সাতবার); hard cut on w(ending,আর) to the calm lake at sunset, the ranger on the dock, hat on, bucket beside him; the clouds part, warm light; slow push-in on w(ending,হেরে). End 0.1-0.3 s after the last word.

## People

Roy Sullivan is a real person named in the script (not a politician). He is shown only as a **generic kit cartoon ranger**,
not a likeness of the real man: no photos, no portrait, no attempt at his real face. His name appears only as text (name tag,
certificate).

- **ranger**: a new cast entry built from `rancher` (wide square jaw): a wide-brimmed tan campaign hat, an olive-green ranger
  shirt and trousers, a small gold `RANGER` badge, no mustache (all beats except [hook], [record]-[hat]). The hat is a separate
  prop so it can hop off and come back. A fixed `seed` for every move; a walker's `pace` = speed / 0.61.
- **crowd** ([hook]): 8-12 small generic cartoons from `woman`, `man`, `kid`, `shopper2`, `youngwoman` with umbrellas and
  blankets; small in frame, fixed `seed` each.
- **visitors** ([hat]): 2-3 generic cartoons from `teacher`, `oldman`, `kid` looking at the case; fixed `seed` each.
- No real public figures appear. No other people.
- Every strike is cartoon and non-graphic: flash, smoke puffs, soot, a frizzed tuft, a pinging toenail spark. Nothing gory.
- Faces stay out of the caption band (0.62-0.76 of the height) whenever a caption shows: use `sy`, or cut instead of craning.
- Change eye-lines with `gz()`; end any gesture before the camera moves off a person (LIMBPOP). Smoke puffs and splashes use
  `particle()` with `puffEnv` (PUFF).
