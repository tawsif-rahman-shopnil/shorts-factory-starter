# Plan - 08_only_person_confirmed

Voice 68.80 s, 124 words, 53 captions, aligner `elevenlabs_tts`, hard checks PASS. Two CAPWIDE warnings (cap 9 @ 13.60 s
"মুড়ি দিয়ে ঘুমোচ্ছিলেন।", cap 34 @ 44.00 s "যাঁকে meteorite লাগার"): caption-layout warnings only; the words stay exactly as written.

## Story

`08_only_person_confirmed`

## Kit

- No existing kit has a 1950s American house or outer space (grocery is a shop, downtown is a 1930s commercial block, india
  and japan are elsewhere), so this story builds a small **house set** plus a **space set** in `set.tsx`, in the kit style
  (flat toon materials, dark ink outlines `#241726`, orange/teal palette, procedural textures). Reuse from `kits/downtown`
  where it fits: lamp posts, mailbox, a parked `Car` and street pieces for the quiet street outside the house.
- Hero prop: **the stone** (the brightest, most detailed thing): a fist-sized black, pitted, faceted rock with a faint
  scorched rim. States: glowing streak (falling), on the floor, in hands, in a glass case. Its in-world text labels:
  `METEORITE`, and a small tag `4 KG` in [fall].
- Rooms (a room change is always a camera cut; export `sceneOf`):
  1. `living`: a 1950s living room. A long sofa with a patterned blanket, a big wooden floor-console radio beside it, a wall
     calendar, a lamp, a window with the street behind, a ceiling that is whole or has a jagged hole (state by beat) with a
     light shaft through it. Build walls, floor and ceiling out past every camera view (VOID).
  2. `house`: outside the small white wooden house with a porch and a shingle roof, front lawn, quiet street, autumn trees;
     the roof can show the hole. A town sign `SYLACAUGA` at the street corner.
  3. `space`: a black-blue starfield with a big curved Earth limb below; the stone tumbles past with a glowing trail.
  4. `museum`: a quiet hall, one glass display case on a plinth, a wall sign `MUSEUM`, a small label `METEORITE`.
- Text cards in the world: a wall-calendar page `30 NOVEMBER 1954`, a road sign `SYLACAUGA` and `AMERICA` on a map pin board,
  a name tag `ANN HODGES`, a newspaper/report sheet with a `PROOF` stamp, the case label `METEORITE`.
- Lite light (`08_PREMIUM_LIGHT.md`): a soft warm early-afternoon interior (sleepy, golden window light), a crisp pale-blue
  autumn day outside, cold deep-blue space with a warm orange glow on the falling stone, a calm cool museum with one warm
  spot on the case. Warm vs teal throughout.

## Hook

0.00-2.72 s: warm, sleepy living room. A woman lies on the sofa under a blanket, eyes closed, a slow breathing rise; the
radio glows softly; the camera creeps in from a wide toward her (her head high in the frame, above the caption band).
Then a hard cut on "আর" to the sky, where a glowing stone streaks down toward the little house (see [strike]).

## Beats

- [hook] 0.00-2.72 s "তিনি দুপুরে আরাম করে ঘুমোচ্ছিলেন…" - living, afternoon: the woman asleep on the sofa under a blanket, slow creep-in; a small snore puff on w(hook,ঘুমোচ্ছিলেন…).
- [strike] 2.72-6.32 s "আর তখনই মহাকাশ তাঁকে আঘাত করল।" - space then down: the glowing stone tumbles past the Earth's limb on w(strike,মহাকাশ); the camera follows it in a fast tilt-down and lands on the house roof from above as a white flash hits on w(strike,আঘাত).
- [date] 6.32-10.66 s "30 November 1954, Sylacauga, America।" - house, calm autumn day (before the impact): the white house on its quiet street; a calendar card `30 NOVEMBER 1954` on w(date,30); pull back past the corner sign `SYLACAUGA` on w(date,Sylacauga,) and a map pin `AMERICA` on w(date,America।).
- [sofa] 10.66-15.28 s "Ann Hodges নিজের বাড়ির sofa-য় কম্বল মুড়ি দিয়ে ঘুমোচ্ছিলেন।" - living: name tag `ANN HODGES` lands on w(sofa,Ann); camera travels along the sofa on w(sofa,sofa-য়), she pulls the blanket up on w(sofa,কম্বল) and settles to sleep.
- [hole] 15.28-19.04 s "হঠাৎ ছাদে একটা গর্ত। একটা কালো পাথর," - living, from low: the ceiling bursts on w(hole,হঠাৎ) (plaster dust via `particle()` + `puffEnv`), a jagged hole with daylight; push up into the hole; the black stone drops through on w(hole,কালো).
- [fall] 19.04-22.88 s "প্রায় 4 কেজি, ছাদ ভেঙে ঢুকল… radio-তে" - living: slow-motion feel, the stone in the air with a small `4 KG` tag on w(fall,4); it falls the rest of the way and smashes into the top of the floor radio on w(fall,radio-তে) (the radio lid dents, dust puff).
- [hit] 22.88-27.08 s "ধাক্কা খেয়ে লাফিয়ে… সোজা Ann-এর কোমরে লাগল।" - living: the stone bounces off the radio in an arc (camera follows) on w(hit,লাফিয়ে…) and thumps her side on w(hit,কোমরে) - a cartoon bonk with stars, no blood; she jolts awake with the `shock` face, framed high.
- [rock] 27.08-30.64 s "এটা সাধারণ পাথর ছিল না। এটা meteorite," - living: the stone on the floor rug; slow push-in to its pitted surface; a label `METEORITE` appears beside it on w(rock,meteorite,).
- [space] 30.64-35.20 s "কোটি কোটি বছরের পুরোনো, মহাকাশ থেকে আসা একটা টুকরো।" - space: the stone drifts among stars, a slow arc around it (time passing: stars wheel by) on w(space,কোটি); pull back to show the Earth limb on w(space,মহাকাশ).
- [bruise] 35.20-39.52 s "Ann-এর গায়ে একটা বড়, গাঢ় নীল দাগ পড়ল," - living: a doctor at the sofa holds up a clipboard with a simple body outline; a big dark-blue patch blooms on the outline's hip on w(bruise,নীল) (non-graphic, nothing shown on her body); she holds an ice pack to her side.
- [fine] 39.52-44.00 s "কিন্তু তিনি সুস্থ ছিলেন। তিনিই ইতিহাসের প্রথম মানুষ," - living: the doctor gives a thumbs-up on w(fine,সুস্থ), she sits up and smiles; camera pulls back and rises on w(fine,ইতিহাসের) as a big `1ST` card glows over the hole-lit room on w(fine,প্রথম).
- [proof] 44.00-47.52 s "যাঁকে meteorite লাগার পাকা প্রমাণ আছে।" - insert on a table: a report sheet with a drawing of the stone and her name `ANN HODGES`; a red stamp `PROOF` thumps down on w(proof,প্রমাণ).
- [fight] 47.52-50.48 s "তারপর শুরু হল এক অদ্ভুত লড়াই।" - house, front porch: the stone sits on a small porch table; two women step in from left and right and stop face to face on w(fight,লড়াই।).
- [landlady] 50.48-55.34 s "বাড়ির মালকিন বললেন, "পাথর আমার জমিতে পড়েছে, ওটা আমার।"" - porch: push-in on the landlady; she points down at the lawn on w(landlady,জমিতে) then reaches for the stone on w(landlady,আমার।") (gesture ends before the camera leaves her).
- [ann] 55.34-59.76 s "Ann বললেন, "পাথর আমার গায়ে পড়েছে, ওটা আমার।"" - porch: arc round to Ann; she taps her sore side on w(ann,গায়ে) and pulls the stone back to her on w(ann,আমার।") (`gz()` to the landlady).
- [museum] 59.76-64.00 s "শেষে সেই meteorite একটা museum-কে দান করা হল।" - museum: wall sign `MUSEUM` on w(museum,museum-কে); push-in to the stone resting in its glass case with the label `METEORITE` on w(museum,দান).
- [ending] 64.00-68.80 s "কোটি কোটি বছর মহাকাশে ঘুরে… এসে নামল একটা sofa-য়।" - space: the stone tumbles past stars and Earth on w(ending,মহাকাশে); hard cut on w(ending,এসে) to the living room: the empty sofa, blanket and the hole of light in the ceiling above; slow push-in landing on the sofa on w(ending,sofa-য়।). End 0.1-0.3 s after the last word.

## People

Ann Hodges is a real person named in the script. She is shown only as a **generic kit cartoon**, a stylised 1950s housewife,
not a likeness of the real woman: no photos, no portrait, no attempt at her real face or hair. Her name appears as text
(name tag, report sheet) only. The landlady is unnamed in the script and stays a generic cartoon.

- **ann**: a new cast entry built from `shopper` (round head) in a plain blue house dress, hair in a simple bob, no hat
  ([hook], [sofa]-[fine], [fight], [ann]). Mostly lying or sitting; a fixed `seed` for any move; a walker's `pace` = speed / 0.61.
- **landlady**: a generic cartoon from `teacher` (bun, glasses) recoloured to a mustard-and-brown dress ([fight], [landlady]). Fixed `seed`.
- **doctor**: generic `banker`-style man without a hat, white coat over the suit, black bag and clipboard ([bruise], [fine]). Fixed `seed`.
- No other people. No real public figures appear.
- The hit is a cartoon bonk; the bruise is shown only as a blue mark on the doctor's diagram, never on her body.
- Faces stay out of the caption band (0.62-0.76 of the height) whenever a caption shows: frame the sofa so her head sits high (`sy`), or cut.
- Change eye-lines with `gz()`; end any gesture before the camera moves off a person (LIMBPOP).
