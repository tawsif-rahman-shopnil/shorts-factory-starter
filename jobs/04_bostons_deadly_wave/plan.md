# Plan - 04_bostons_deadly_wave

Voice 73.36 s, 132 words, aligner `elevenlabs_tts`, hard checks PASS. Two CAPWIDE warnings (cap 22 @ 28.64 s
"Molasses-এর একটা বাদামি", cap 54 @ 68.40 s "সবচেয়ে মিষ্টি জিনিসটাই…"): caption-layout warnings only; the words stay exactly as written.

## Story

`04_bostons_deadly_wave`

## Kit

- **downtown** kit (`engine/kits/downtown`: Town, StreetClock, Car): its early-1900s brick blocks stand in for the 1919 Boston
  waterfront district. Add a horse and cart in place of most cars. The street must reach past every camera view (VOID).
- **Story-built pieces** in `set.tsx`, in the same style (flat toon materials, dark ink outlines):
  - the **tank**: a huge round steel tank (the hero prop, the brightest and most detailed thing), with rows of rivets,
    plate seams and a ladder. It needs states: whole, rivets popping (each one a small flying disc plus a puff via `particle()`/`puffEnv`),
    split open.
  - the **molasses wave**: a glossy dark-brown wall/sheet that sweeps down the street, then a flat sticky flood, waist-deep, with slow ripples.
  - an **elevated railway** on steel posts along the street (the track bends in [buildings]); a small wooden house that tips over.
  - the **inspector's office**: a desk, a lamp, papers, a small tank drawing on the wall (in [probe]/[untested]).
- Rooms (a room change is always a camera cut; export `sceneOf`):
  1. `street`: the downtown street with the tank at the end of it, by the railway. The main room.
  2. `office`: the inspector's office (the investigation).
  3. `title`: a plain warm backdrop for the big text cards (hook year, date/place), or do these as in-world signs on `street`.
- Lite light: a cold, clear January day (pale blue sky, low sun). The molasses is warm brown and glossy against the cold blue-grey street;
  [smell] is a warm summer light on the same street (a time change, so a cut).

## Hook

0.00-5.68 s: a wide street, then a huge brown wave rears over the rooftops. Big text **1919** pops on "1919" (0.00 s);
on "tsunami" (2.14 s) the wave towers over the street. On "কিন্তু সেটা জল ছিল না…" the camera pushes into the wave's surface:
it is not blue water but thick, glossy brown syrup dripping off the crest. Strange and sweet at once: that is the hook.

## Beats

- [hook] 0.00-5.68 s "1919 সালে একটা শহরে tsunami এসেছিল। কিন্তু সেটা জল ছিল না…" - wide street, big "1919" text; a towering brown wave over the roofs on w(hook,tsunami); push-in to its glossy brown crest on w(hook,জল).
- [syrup] 5.68-10.16 s "ছিল গুড়ের মতো ঘন, মিষ্টি syrup: molasses।" - close-up: a ladle lifts thick brown molasses that drips slowly back into a barrel; a label "MOLASSES" on the barrel lands on w(syrup,molasses।).
- [place] 10.16-13.52 s "15 January, Boston, America।" - cut to the calm street before the disaster, people walking in coats; a street sign / newspaper banner shows "15 January" then "Boston" on their words.
- [tank] 13.52-19.12 s "শহরের মাঝখানে একটা বিশাল tank-এ লক্ষ লক্ষ লিটার molasses রাখা ছিল।" - crane up from the street to the giant tank towering over the houses and the railway; tiny people beside it for scale; a cutaway shows the tank brim-full of brown.
- [bang] 19.12-22.72 s "দুপুরে হঠাৎ জোরে আওয়াজ… যেন গুলি চলছে।" - the StreetClock at noon; on w(bang,আওয়াজ…) people on the street freeze and turn, startled; a quick shake of the camera on w(bang,গুলি).
- [burst] 22.72-28.64 s "Tank-এর rivet একে একে ভেঙে যাচ্ছিল। তারপর পুরো tank ফেটে গেল।" - close on the tank's seam: rivets pop out one after another (each on its own frame, three in a row); pull back as the whole tank splits open on w(burst,ফেটে).
- [wave] 28.64-32.88 s "Molasses-এর একটা বাদামি দেওয়াল রাস্তায় ছুটে এল।" - low street-level shot: a brown wall of molasses as tall as the houses rolls down the street toward the camera on w(wave,ছুটে).
- [speed] 32.88-38.24 s "ধারণা করা হয়, তার speed ছিল ঘণ্টায় 50 কিলোমিটারেরও বেশি।" - side tracking shot racing beside the wave; it overtakes a running man; big text "50 km/h" pops on w(speed,50).
- [buildings] 38.24-41.52 s "বাড়ি ভেঙে পড়ল, রেললাইন বেঁকে গেল," - the wooden house tips and collapses on w(buildings,ভেঙে); the elevated rail track bends down on w(buildings,বেঁকে).
- [trapped] 41.52-44.64 s "মানুষ আর ঘোড়া তার মধ্যে আটকে গেল।" - wide on the flooded street: a man and a cart horse stuck waist-deep in the brown flood, struggling slowly.
- [sticky] 44.64-47.68 s "সমস্যা হল, molasses জলের মতো নয়।" - split comparison: a glass of water pours fast and splashes; a glass of molasses barely oozes out.
- [stuck] 47.68-50.72 s "একবার আটকালে বেরোনো প্রায় অসম্ভব।" - close: a boot pulled up from the molasses, long sticky strands stretch and pull it back down on w(stuck,অসম্ভব।).
- [toll] 50.72-54.83 s "21 জন মারা গেলেন। আহত হলেন প্রায় 150 জন।" - the quiet, ruined street from above, the flood glistening; text "21" then "150" on their words; a nurse helps a hurt man to a stretcher (no injury shown).
- [probe] 54.83-59.10 s "পরে তদন্তে জানা গেল: tank দুর্বলভাবে বানানো হয়েছিল," - office: an inspector with a magnifying glass over the tank drawing; on w(probe,দুর্বলভাবে) the drawing shows thin plates and a crack.
- [untested] 59.10-61.84 s "ঠিকমতো test পর্যন্ত করা হয়নি।" - close on a clipboard checklist: the line "TEST" with an empty box; a red stamp "NOT TESTED" on w(untested,হয়নি।).
- [smell] 61.84-64.80 s "লোকে বলে, গরমকালে" - cut to the same street, now cleaned, on a warm summer day; people in light clothes walk by.
- [today] 64.80-68.40 s "আজও ওই এলাকায় একটা মিষ্টি গন্ধ পাওয়া যায়।" - a passer-by stops and sniffs; soft brown-gold wavy "smell" lines rise from the cobbles on w(today,গন্ধ).
- [ending] 68.40-73.36 s "সবচেয়ে মিষ্টি জিনিসটাই… হয়ে উঠেছিল সবচেয়ে প্রাণঘাতী।" - callback: a slow push in on a single drop of molasses falling from the broken tank rim; slow pull back to the empty broken tank over the street on w(ending,প্রাণঘাতী।). End 0.1-0.3 s after the last word.

## People

No real person is named in the script. Everyone is a generic kit cartoon; no likeness of any real person, no photos, no portraits.

- **walkers** (5-6): generic downtown cartoons in winter coats and hats (`man`, `woman`, `shopper2`, `oldman`, `paperboy`, `youngwoman`), on the street in [place], [tank], [bang]. Fixed `seed` each; walking `pace` = speed / 0.61.
- **runner**: `youngman`, fleeing the wave in [speed]. Fixed `seed`; `pace` = speed / 0.61.
- **worker**: `man` (flat cap, overalls), stuck in the flood in [trapped] and the boot close-up in [stuck].
- **horse**: a generic cartoon cart horse (story-built in the same style), stuck in the flood in [trapped].
- **nurse**: `nurse`, helping a hurt man to a stretcher in [toll]; nothing graphic.
- **inspector**: `banker`-style generic man in a grey suit with a magnifying glass, in [probe] (and the clipboard hand in [untested]).
- **summer passer-by**: `youngwoman` in a light dress, sniffing in [today]; others in summer clothes in [smell].
- Faces stay out of the caption band (0.62-0.76 of the height) whenever a caption shows: frame faces high (`sy`) or cut.
- Change eye-lines with `gz()`; end any gesture before the camera moves off a person (LIMBPOP).
