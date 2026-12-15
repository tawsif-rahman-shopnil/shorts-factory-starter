# Plan - 03_soldier_kept_fighting

Voice 71.60 s, 143 words, aligner `elevenlabs_tts`, hard checks PASS. One CAPWIDE warning (cap 50 @ 57.92 s,
"তাঁর পুরোনো commander-কে"): that is a caption-layout warning; the words stay exactly as written.

## Story

`03_soldier_kept_fighting`

## Kit

- **downtown** kit (`engine/kits/downtown`: Town, StreetClock, Car): the outside world: the 1945 street party and the 1950s/60s street.
- **Story-built jungle** in `set.tsx` (no jungle kit is known from the template; build checks `engine/kits/` first and uses one if it exists):
  dense trees, broad leaves, vines, a mud path and a lean-to hide. It must reach past every camera view (VOID).
- Rooms (a room change is always a camera cut; export `sceneOf`):
  1. `street`: downtown street with bunting (1945) / shop signs and a TV-shop window (1950s-60s).
  2. `hq`: small army office: desk, wall map of islands, a lamp (1944 order; the same desk props reused for 1974).
  3. `shore`: the Lubang beach edge: sand, a small landing boat, palms, jungle wall behind.
  4. `jungle`: the clearing and the hide: the main room for the soldier.
  5. `home`: a 1960s living room with a TV set (the moon landing on the screen as a tiny generic astronaut).
- Lite light; the jungle gets warm-green dappled light, `street` and `home` are neutral daylight.

## Hook

0.00-3.56 s: a cheering cartoon crowd on the downtown street, confetti and bunting; a newspaper-style banner slams in
with the big digits **1945** on "1945" (1.60 s). On "কিন্তু" (3.56 s), a hard cut to the silent jungle: the contrast is the hook.

## Beats

- [hook] 0.00-3.56 s "World War 2 শেষ হয়েছিল 1945 সালে।" - downtown street party, confetti, a banner with big "1945" slams in on w(hook,1945).
- [alone] 3.56-7.63 s "কিন্তু একজন মানুষকে কেউ..." - cut to the jungle: one soldier crouched in the leaves, rifle held, alone; the leaves sway; text "29" pops on w(alone,29).
- [officer] 7.63-11.36 s "Hiroo Onoda, Japan-এর এক officer।" - medium shot of the soldier standing at attention in a neat uniform; name card text "Hiroo Onoda" beside him.
- [island] 11.36-15.59 s "1944 সালে তাঁকে Philippines-এর Lubang..." - shore: the landing boat touches the sand, the soldier steps off into the jungle edge; text "1944" and a label "Lubang Island".
- [order] 15.59-18.72 s "order ছিল: "কখনো surrender করবে না।"" - hq: an older commander hands a sealed paper across the desk; the soldier salutes. Close-up of the paper as the quote plays.
- [leaflets] 18.72-23.76 s "War শেষ হল। প্লেন থেকে leaflet..." - jungle from below: a small plane crosses the sky, paper leaflets flutter down through the leaves; one lands showing "War is over" on w(leaflets,"War).
- [trick] 23.76-27.84 s "Onoda ভাবলেন… এটা শত্রুর চাল।..." - the soldier picks up the leaflet, narrows his eyes, crumples it, and slips back into the hide on w(trick,লুকিয়ে).
- [years] 27.84-33.28 s "বছর কেটে গেল। সঙ্গীরা একে একে..." - the hide over time: leaves change, the uniform gets patched; three soldiers by the hide become two, then one (each fades on its own word).
- [decades] 33.28-36.40 s "1950-এর দশক, 1960-এর দশক…" - street: a shop sign flips "1950s" then "1960s"; cars and clothes change between the two.
- [world] 36.40-40.64 s "দুনিয়া বদলে গেল। TV এল,..." - home: a cartoon family round a new TV; on "চাঁদে" the screen shows a tiny generic astronaut stepping onto a grey moon.
- [holdout] 40.64-44.80 s "Onoda তখনও জঙ্গলে, নিজের war..." - jungle: the soldier, older and alone, on patrol with his rifle, still alert, moving between trees.
- [traveller] 44.80-50.85 s "1974 সালে এক তরুণ Japanese traveller..." - jungle path: a young backpacker walks in ("1974" text, then the name card "Norio Suzuki"); on w(traveller,খুঁজে) the soldier steps out of the leaves in front of him.
- [condition] 50.85-54.16 s "Onoda বললেন: "আমি তখনই অস্ত্র..." - two-shot in the clearing: the soldier keeps his rifle and shakes his head, firm; the traveller listens.
- [commander] 54.16-57.12 s "যখন আমার commander আমাকে order..." - close on the soldier, his eyes going to the far distance; a small thought-panel of the commander from [order].
- [return] 57.12-60.48 s "তাই Japan থেকে তাঁর পুরোনো..." - shore: the boat lands again; the commander, now grey-haired in a plain jacket, steps onto the sand with a paper.
- [reading] 60.48-64.16 s "তিনি order পড়ে শোনালেন। আর 29..." - clearing: the commander reads the paper aloud; the soldier stands to attention in front of him; text "29" on w(reading,29).
- [rifle] 64.16-66.80 s "Onoda নিজের rifle নামিয়ে রাখলেন।" - close: the soldier lowers his rifle and lays it on the ground on w(rifle,নামিয়ে); he stays saluting.
- [ending] 66.80-71.60 s "ভাবুন… একটা order, যেটা..." - slow pull back and up from the rifle on the ground to the whole jungle; the order paper in the commander's hand; big "29" text on the last word.

## People

All are generic kit cartoons with no likeness of any real person. The real men named in the script (Hiroo Onoda, Norio
Suzuki, the commander) appear only as generic cartoons: a soldier, a backpacker and an officer, with no matching faces,
and their names appear only as on-screen text. No photos, no portraits, no real insignia.

- **soldier** (Onoda): generic kit soldier in a plain khaki uniform and cap, rifle prop. Neat in [officer]/[order]/[island]; patched and older from [years] on. Fixed `seed`; walking `pace` = speed / 0.61.
- **companions** (2): generic soldiers in the same plain uniform, only in [years]; each fades out on its own word. Fixed seeds.
- **commander**: a generic older officer at the desk in [order] and the thought-panel in [commander]; the same cartoon, grey-haired in a plain jacket, in [return]/[reading].
- **traveller** (Suzuki): a generic young backpacker in a cap and casual clothes, in [traveller] and [condition]. Fixed `seed`.
- **crowd** (6-8): generic downtown cartoons cheering in [hook]; passers-by in [decades].
- **family** (3): generic cartoons on a sofa in [world].
- **astronaut**: a tiny generic suited figure shown only on the TV screen in [world]; no flag, no mission marks.
- Faces stay out of the caption band (0.62-0.76 of the height) whenever a caption shows: frame the faces high (`sy`) or cut.
