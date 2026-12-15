# Plan - 06_doctor_removed_his

Voice 72.72 s, 125 words, 55 captions, aligner `elevenlabs_tts`, hard checks PASS. Four CAPWIDE warnings (cap 0 @ 0.00 s
"হাজার হাজার কিলোমিটারের", cap 17 @ 22.64 s "মৃত্যু প্রায় নিশ্চিত।", cap 24 @ 32.16 s "একটা সিদ্ধান্ত নিলেন,",
cap 46 @ 61.88 s "দু'সপ্তাহের মধ্যে তিনি"): caption-layout warnings only; the words stay exactly as written.

## Story

`06_doctor_removed_his`

## Kit

- No existing kit has snow or a polar base (grocery, downtown, india, japan are all temperate towns), so this story builds an
  **antarctica set** in `set.tsx` in the kit style (flat toon materials, dark ink outlines `#241726`, orange/teal palette,
  procedural textures):
  - **ice**: a huge flat snowfield with low drifts and pale-teal ice ridges, built out past every camera view to the horizon
    (VOID); a sky dome with a clear cold-day state and a storm state (grey-white, driving snow via `particle()` + `puffEnv`, PUFF).
  - **station**: a small cluster of 3 low wooden huts on stilts, half buried in snow, warm orange windows, a radio mast, a
    plain red flag, a sign as text `RESEARCH STATION` with `1961` below it; a snow tractor parked beside.
  - **medroom** (the hero room, the brightest and most detailed): a small cabin room: one operating table with a white sheet, a
    big round surgical lamp overhead, an instrument tray (scalpel, syringe, clamps as simple toon shapes), a round hand mirror on
    a stand, a wall clock, a wall calendar, an anatomy chart (a simple body outline with a highlighted appendix), a frosted
    window showing the storm, a cot and a small stove.
  - **map**: a big globe / flat map card for the title moments: a pin drops on the white continent labelled `ANTARCTICA`;
    big year text `1961`; distance text.
  - Props: a thermometer, a small glass jar (for the removed appendix, a tiny cartoon pink bean, nothing anatomical), a
    surgical mask and cap, a blade (scalpel) as hero close-up prop.
- Rooms (a room change is always a camera cut; export `sceneOf`):
  1. `ice`: the open snowfield with the station far off (hook, storm, ending).
  2. `station`: the huts close up from outside.
  3. `medroom`: inside the medical cabin (most of the story).
  4. `map`: the globe / map card with in-world text.
- Lite light (`08_PREMIUM_LIGHT.md`): cold pale-blue snow and teal shadows outside; warm orange lamp and stove light inside the
  medroom, so the warm room sits against the cold world (orange/teal). The storm beats are dimmer and grey; the [back] beat
  is a bright clear day.
- **Non-graphic rule**: no blood, no wound, no open belly ever on screen. The surgery is shown through the lamp, the tray, the
  mirror, his face and hands, and the sheet over his body; the "cut" is a cut-away to the lamp / a reaction, never the incision.

## Hook

0.00-4.08 s: an endless white snowfield, a cold wind. One tiny figure in a white doctor's coat and head mirror stands alone in
the middle; the camera rises fast and very high until he is a dot and there is nothing else to the horizon, while the words
"হাজার হাজার কিলোমিটারের" run. On "doctor…" a white text `DOCTOR` with an arrow points down at the dot. Then [patient] cuts
to the same man lying on the operating table: the paradox (doctor = patient) is clear by 5 s.

## Beats

- [hook] 0.00-4.08 s "হাজার হাজার কিলোমিটারের মধ্যে তিনিই একমাত্র doctor…" - ice: the lone doctor in a white coat in the endless snow; crane up very high on w(hook,হাজার) until he is a dot; text `DOCTOR` + arrow lands on w(hook,doctor…).
- [patient] 4.08-6.48 s "আর patient তিনি নিজেই।" - medroom: cut to the same man on the operating table under the lamp, a sheet up to his chest; a text tag `PATIENT` on w(patient,patient); he turns his head to the camera (`gz()`) on w(patient,নিজেই।).
- [place] 6.48-9.52 s "1961, Antarctica।" - map: big text `1961` on w(place,1961,); the globe turns to the bottom and a red pin drops on the white continent with the label `ANTARCTICA` on w(place,Antarctica।).
- [station] 9.52-15.48 s "এক Soviet research station-এ 27 বছরের surgeon, Leonid Rogozov।" - station: travel in over the snow to the huts with the red flag and sign `RESEARCH STATION` on w(station,research); cut-in inside the medroom door: the young doctor in a white coat, sleeves up; text `27` pops on w(station,27); a name tag `LEONID ROGOZOV` on w(station,Leonid).
- [pain] 15.48-18.56 s "একদিন পেটে তীব্র ব্যথা। জ্বর।" - medroom, at his cot: he bends and clutches his belly on w(pain,পেটে) (worried face, a red cartoon pain-star at the belly, no gore); a thermometer in his mouth, its red line climbs on w(pain,জ্বর।).
- [diag] 18.56-21.27 s "তিনি বুঝে গেলেন: appendicitis।" - push past him to the anatomy chart on the wall; the small appendix on the chart glows red, text `APPENDICITIS` on w(diag,appendicitis।).
- [risk] 21.27-24.40 s "Appendix ফেটে গেলে মৃত্যু প্রায় নিশ্চিত।" - close on the chart: the red glow throbs and a crack line shows on w(risk,ফেটে); the lamp flickers and the room darkens on w(risk,মৃত্যু); his face drops (sad/worried).
- [storm] 24.40-27.12 s "বাইরে বরফের ঝড়। কোনো plane আসতে পারবে না।" - ice, storm state: the huts in driving snow (particles) on w(storm,বরফের); a small plane icon/text `NO FLIGHTS` with a red cross, or a little plane turning back into the white, on w(storm,plane).
- [alone] 27.12-30.88 s "Station-এ আর কোনো doctor নেই।" - station interior, the common room: the team (generic cartoons: a driver, a radio man, a meteorologist) look at each other; nobody has a white coat; a slow pan past them to the empty doctor's chair on w(alone,doctor).
- [decision] 30.88-36.56 s "তখন Rogozov এমন একটা সিদ্ধান্ত নিলেন, যা শুনলে আজও গায়ে কাঁটা দেয়।" - medroom: he stands at the window, the storm behind; slow push in to his face (high in the frame, `sy`) as he turns from the window on w(decision,সিদ্ধান্ত) (`gz()` to the tray); the lamp clicks on.
- [self] 36.56-39.10 s "তিনি নিজের operation নিজেই করবেন।" - he pulls on a surgical cap and mask on w(self,operation); top-down on the instrument tray as he lays it out, the blade catching the light on w(self,নিজেই).
- [team] 39.10-44.24 s "Team-এর একজন instrument এগিয়ে দিলেন, আরেকজন ধরলেন mirror।" - medroom wide: he half-sits on the table under the sheet; helper one hands him a clamp on w(team,instrument); in the same take the camera trucks to helper two who raises the round mirror on its stand on w(team,mirror।).
- [incision] 44.24-49.60 s "Rogozov নিজের পেটে local anaesthesia দিলেন… আর cut করলেন।" - close on his hands (sheet covers the body): a syringe goes in below frame on w(incision,anaesthesia); on w(incision,cut) the camera tilts up away from his hands to the big lamp flaring white (cut-away; no incision shown), helpers flinch.
- [mirror] 49.60-53.44 s "কখনো mirror দেখে, কখনো হাত দিয়ে অনুভব করে।" - over his shoulder into the round mirror: only his concentrating face and the lamp reflected on w(mirror,mirror); then a close on his face, eyes closed, as he works by feel on w(mirror,অনুভব) (hands below frame).
- [weak] 53.44-58.64 s "কয়েক মিনিট পরপর দুর্বল লাগত, থামতেন… আবার শুরু করতেন।" - medroom: the wall clock ticks; he sags back, tired face, a helper steadies his shoulder on w(weak,দুর্বল); he rests still on w(weak,থামতেন…); he sits up again, determined face, on w(weak,আবার).
- [out] 58.64-61.88 s "প্রায় দু'ঘণ্টা পর appendix বাইরে।" - the wall clock hands spin two hours on w(out,দু'ঘণ্টা); cut-in on a small glass jar on the tray: a tiny cartoon pink bean drops in, text `APPENDIX` label on the jar on w(out,appendix).
- [back] 61.88-65.20 s "দু'সপ্তাহের মধ্যে তিনি আবার কাজে ফিরলেন।" - the wall calendar flips 14 pages on w(back,দু'সপ্তাহের); cut: bright clear day at the station, he walks out of the hut door in his white coat with his bag, back to work, on w(back,ফিরলেন।).
- [imagine] 65.20-68.48 s "ভাবুন… ভয়ের সামনে তিনি একা," - medroom, dim: the camera slowly circles the table under the one lamp in the dark room; he is a small figure alone in the light on w(imagine,একা,).
- [hand] 68.48-72.72 s "আর কাঁপছিল তাঁরই হাত। তবুও তিনি blade ছাড়েননি।" - close on his gloved hand holding the blade, trembling on w(hand,কাঁপছিল); on w(hand,তবুও) the grip tightens and the trembling stops; slow push on the steady blade glinting in the lamp light. End 0.1-0.3 s after the last word.

## People

Leonid Rogozov is a real person named in the script. He is shown only as a **generic kit cartoon**, a stylised young doctor,
not a likeness of the real man: no photos, no portrait, no copy of the well-known surgery photographs, no attempt at his real
face or hair. His name appears as text (name tag) only. No politician or other public figure appears; "Soviet" is shown only
through the plain red flag and the station.

- **rogozov**: a new cast entry built from `youngman` (ball head): short dark hair, no hat, a white doctor's coat over a
  cream shirt, a round head mirror on a band in [hook]; a surgical cap and mask (mask down when he speaks/reacts) from [self]
  to [hand]. Expressions: worried, sad, tired, closed (concentrating), proud/determined. One fixed `seed` for each walking
  appearance ([hook], [back]); a walker's `pace` = speed / 0.61.
- **helper1** (hands the instruments): from `mechanic`, in a thick knitted sweater and fur-lined cap; in [alone], [team],
  [incision], [weak].
- **helper2** (holds the mirror): from `man`, in a parka, mustache; in [alone], [team], [mirror], [incision].
- **radioman**: from `youngman`, headphones, sweater; in [alone] only.
- All team members are generic cartoons; fixed `seed` for anyone who moves.
- Non-graphic: no blood, wound or open body ever on screen; the sheet covers him; the surgery is told by faces, hands, lamp,
  mirror and tray.
- Faces stay out of the caption band (0.62-0.76 of the height) whenever a caption shows: frame faces high (`sy`) or cut.
  The table shots look down or across so his face sits in the upper half.
- Change eye-lines with `gz()`; end any gesture (handing the clamp, raising the mirror) before the camera moves off a person (LIMBPOP).
