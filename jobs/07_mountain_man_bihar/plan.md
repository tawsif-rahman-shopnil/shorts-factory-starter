# Plan - 07_mountain_man_bihar

Voice 68.32 s, 130 words, 52 captions, aligner `elevenlabs_tts`, hard checks PASS. Two CAPWIDE warnings (cap 19 @ 23.36 s
"সময়মতো চিকিৎসা পাননি।", cap 42 @ 55.52 s "55 কিলোমিটারের যাত্রা"): caption-layout warnings only; the words stay exactly
as written.

## Story

`07_mountain_man_bihar`

## Kit

- India story, so the base is **`kits/india`** (Azamgarh kit: painted plaster / dirt / crop textures, thatched hut, hand pump,
  charpai, trees, milestone, the kurta/saree Indian cast). The kit has no hill, so this story adds a **Gehlaur set** in
  `set.tsx` in the same style (flat toon solids, vertex colours, dark ink outlines `#241726`, painted canvas textures), reusing
  the kit's hut, hand pump, charpai, trees, field rows, `paintDirt` and `paintCrops`:
  - **village**: 5-6 mud-walled huts with thatch roofs, a hand pump, a charpai, a neem tree, goats tethered at a post, dusty
    ground and a narrow footpath; the **ridge** fills the whole back of every view.
  - **ridge**: one long rocky hill of stacked grey-brown toon boulders and flat rock faces (painted rock texture with cracks),
    dry shrubs; a narrow foot track climbs and winds round its end. Built out past every camera view on both sides and up to
    the sky (VOID). The rock face where he works has a "cut" that grows by fx (`cut` 0..1): a slot of chipped rock with rubble
    and stone chips at its foot, opening to a straight 110 m passage at `cut = 1`.
  - **pass**: the finished passage through the ridge: two tall rock walls, a flat dirt floor, light at the far end; villagers
    and a cycle can walk through.
  - **map**: a painted map card standing in the world (old paper, ink lines): the ridge as a brown band, `GEHLAUR` village dot on
    one side, a town dot on the other; a long red dotted route round the ridge end and a short green line straight through it.
    Text props on it: `BIHAR`, `GAYA`, `GEHLAUR`, `55 KM`, `15 KM`, `110 m`, `1960`, `1982`, `22`. A distance milestone in the
    kit style (white-and-yellow stone) for numbers in the world.
  - Props: a hero **hammer** and **chisel** (wooden handles, dark iron heads; hero props, kept >= 80 % visible, PROPVIS), a
    brass water pot (lota/matka), 2 toon goats, a small cloth bundle of coins, a cycle.
  - Dust and stone chips from each hammer strike through `particle()` with `puffEnv` (PUFF).
- Rooms (a room change is always a camera cut; export `sceneOf`):
  1. `village`: the huts at the foot of the ridge.
  2. `ridge`: the rock face and the track round the hill (most of the story).
  3. `pass`: the finished cut through the ridge.
  4. `map`: the map card with in-world text.
- Lite light (`08_PREMIUM_LIGHT.md`): hot dry Bihar day, warm ochre ground and rock, teal-blue shadows; [late] is dusk, dim
  and cooler; [vow] a low orange evening sun; [years] cycles day/night/season light quickly; [title] and [love] a warm golden
  light through the pass.
- Non-graphic: no blood or wound ever; the fall is told by the dropped water pot and her pained face.

## Hook

0.00-2.72 s: a close, low shot on a dusty track: one man in a white vest and dhoti seen from behind (face high in the frame);
on w(hook,হাতুড়ি।) a hammer swings into his hand and the camera follows it up. On "আর একটা পাহাড়," ([mountain]) the camera
cranes up over his shoulder to reveal a huge rock ridge filling the whole frame in front of him: man vs mountain is clear by 4 s.

## Beats

- [hook] 0.00-2.72 s "একজন মানুষ। একটা হাতুড়ি।" - ridge: a lone man from behind on the track, small against rock; on w(hook,একটা) cut-in on his hand; the hammer lands in his grip on w(hook,হাতুড়ি।), the iron head catches the sun.
- [mountain] 2.72-6.16 s "আর একটা পাহাড়, যেটা তাঁর পথ আটকে দাঁড়িয়ে ছিল।" - ridge: crane up over his shoulder on w(mountain,পাহাড়,) to the giant ridge filling the frame; the footpath he stands on runs straight into the rock face and stops on w(mountain,আটকে).
- [place] 6.16-10.16 s "Bihar-এর Gaya জেলার গ্রাম, Gehlaur।" - map: text `BIHAR` on w(place,Bihar-এর), a pin to `GAYA` on w(place,Gaya); cut to village at the foot of the ridge, a wooden sign `GEHLAUR` pops on w(place,Gehlaur।).
- [town] 10.16-12.56 s "এখান থেকে কাছের শহরে যেতে মানুষকে" - village: villagers (one with a cycle, one with a basket) set out on the path; a road sign with an arrow `TOWN ->` pointing at the ridge on w(town,শহরে).
- [detour] 12.56-16.54 s "পুরো পাহাড় ঘুরে যেতে হত। প্রায় 55 কিলোমিটার।" - map: the red dotted route draws itself all the way round the end of the ridge on w(detour,ঘুরে); big text `55 KM` lands on w(detour,55).
- [wife] 16.54-22.16 s "Dashrath Manjhi-র স্ত্রী, Falguni Devi, এই পাহাড়ের পথেই আহত হন…" - ridge track: Dashrath at work in a field below, name tag `DASHRATH MANJHI` on w(wife,Dashrath); his wife climbs the steep rocky path with a water pot, name tag `FALGUNI DEVI` on w(wife,Falguni); she slips on w(wife,আহত), the pot drops and rolls (no blood), she sits clutching her leg, worried face.
- [late] 22.16-25.92 s "আর বলা হয়, সময়মতো চিকিৎসা পাননি।" - ridge at dusk: wide on the long winding track round the hill with the far-off town dot and its tiny light out of reach; a cut-in on the dropped pot lying still in the dust on w(late,চিকিৎসা), light fading.
- [vow] 25.92-31.52 s "সেদিন Dashrath একটা প্রতিজ্ঞা করলেন। এই পাহাড় আর কারও পথ আটকাবে না।" - ridge, low orange evening sun: Dashrath stands facing the rock face, sad -> angry/determined face (`gz()` up to the ridge on w(vow,প্রতিজ্ঞা)); slow push in on his face held high (`sy`); on w(vow,আটকাবে) he sets his palm flat on the rock.
- [goats] 31.52-35.52 s "তিনি ছাগল বিক্রি করে একটা হাতুড়ি আর ছেনি কিনলেন…" - village: he hands the rope of 2 goats to a buyer on w(goats,ছাগল), gets a small cloth of coins on w(goats,বিক্রি); cut-in: hammer on w(goats,হাতুড়ি) and chisel on w(goats,ছেনি) laid in his hands, hero close-up.
- [start] 35.52-38.00 s "আর পাহাড় ভাঙতে শুরু করলেন।" - ridge: over his shoulder at the rock face, chisel set; first strike on w(start,ভাঙতে): a burst of stone chips and dust (PUFF), a crack line appears.
- [mock] 38.00-40.72 s "লোকে হাসল। পাগল বলল।" - ridge foot: 3 villagers watch from below and laugh (grin) on w(mock,হাসল।); one taps his own head with a smirk on w(mock,পাগল) (no extra text; the caption carries the word); he keeps working in the background, small.
- [daily] 40.72-42.80 s "তিনি রোজ আসতে থাকলেন।" - ridge: the same framing, the sun races across the sky; he walks in from the village on w(daily,রোজ) (fixed `seed`), strikes, and walks in again: a repeat cycle.
- [years] 42.80-47.44 s "এক বছর নয়। দশ বছর নয়। পুরো 22 বছর।" - ridge, locked-off time-lapse of the cut: a wall calendar-style counter card in the world flips `1` on w(years,এক), `10` on w(years,দশ), `22` on w(years,22); the slot in the rock deepens each step (`cut` 0.2 -> 0.6 -> 0.95); his hair greys a step at a time.
- [dates] 47.44-50.40 s "1960 থেকে 1982," - map: big text `1960` on w(dates,1960), an arrow sweeps, `1982` on w(dates,1982,).
- [path] 50.40-55.52 s "তিনি পাহাড় কেটে প্রায় 110 metre লম্বা একটা পথ বানালেন।" - pass: travel through the finished cut between two tall rock walls toward the bright far end; text `110 m` stands on the path on w(path,110); the older Dashrath stands at the far end with his hammer on w(path,বানালেন।).
- [shorter] 55.52-60.00 s "55 কিলোমিটারের যাত্রা নেমে এল মাত্র 15 কিলোমিটারে।" - map: the long red route `55 KM` shows on w(shorter,55); it fades and the short green line through the ridge draws on w(shorter,নেমে); text `15 KM` lands on w(shorter,15).
- [title] 60.00-62.72 s "আজ তাঁকে সবাই বলে Mountain Man।" - pass: villagers, a cycle and a woman with a water pot walk through the cut; Dashrath at the side, proud face; a painted roadside board `MOUNTAIN MAN` (text only) on w(title,Mountain).
- [hammer] 62.72-65.92 s "কিন্তু তাঁর আসল শক্তি হাতুড়ি ছিল না…" - pass: close on the worn hammer resting on a rock; slow push; on w(hammer,না…) the camera tilts off the hammer.
- [love] 65.92-68.32 s "ছিল ভালোবাসা থেকে জন্মানো জেদ।" - ridge, golden light: wide on the pass through the ridge; on w(love,ভালোবাসা) the camera finds the old brass water pot set on a rock at the mouth of the pass; slow pull back on w(love,জেদ।) to the whole ridge with its straight cut. End 0.1-0.3 s after the last word.

## People

Dashrath Manjhi and Falguni Devi are real people named in the script. They are shown only as **generic kit cartoons**, a
stylised village labourer and his wife, not likenesses: no photos, no portrait, no copy of well-known photographs or film
posters (no film poster or film stills anywhere), no attempt at his real face, beard or hair. Their names appear as text
(name tags) only. "Mountain Man" appears only as plain text on a roadside board. No politician or other public figure appears.

- **dashrath**: a new cast entry built from `lalbihari` (ball head, plain everyman): a white sleeveless vest (ganji) over a
  white dhoti (kurta outfit, short sleeves, pale colours), a checked red-white gamchha on the shoulder, dark hair that greys a
  step at a time in [years] and is grey from [path] on. Expressions: neutral, sad, worried, angry, closed (working), proud. One
  fixed `seed` for each walking appearance ([hook], [daily], [path]); a walker's `pace` = speed / 0.61.
- **falguni**: from `patni` (saree, bun), a different saree colour; in [wife] only (and the water pot she carried returns
  as a prop in [late] and [love]). Expressions: neutral, worried, sad.
- **buyer**: from `chacha`; in [goats] only.
- **villagers**: `gramin1`, `gramin2`, `gramin4` (laughing in [mock]); `gramin3`, `gramin5`, `gramin6` (walking the path
  in [town] and through the pass in [title]); fixed `seed` for anyone who moves.
- 2 goats: a new simple toon animal prop (box body, ball head, stick legs, ink outline) in [goats] and in the village.
- Faces stay out of the caption band (0.62-0.76 of the height) whenever a caption shows: frame faces high (`sy`) or cut.
  The rock-face shots look up at him or over his shoulder so his face sits in the upper half.
- Change eye-lines with `gz()`; end each strike or hand-over before the camera moves off a person (LIMBPOP).
