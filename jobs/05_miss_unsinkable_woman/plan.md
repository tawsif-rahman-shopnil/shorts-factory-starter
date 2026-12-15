# Plan - 05_miss_unsinkable_woman

Voice 68.24 s, 134 words, 60 captions, aligner `elevenlabs_tts`, hard checks PASS. Two CAPWIDE warnings (cap 3 @ 3.36 s
"সবচেয়ে বড় দুর্ভাগ্যও", cap 22 @ 24.80 s "Iceberg-এর সঙ্গে ধাক্কা।"): caption-layout warnings only; the words stay exactly as written.

## Story

`05_miss_unsinkable_woman`

## Kit

- No existing kit has ships or open sea (grocery, downtown, india, japan are all on land), so this story builds a **sea set**
  in `set.tsx` in the kit style (flat toon materials, dark ink outlines `#241726`, orange/teal palette, procedural textures):
  - **ocean**: a large low-poly water plane with slow toon swell, built out past every camera view to the horizon (VOID);
    a sky dome with a day and a night state.
  - **liner** (the hero prop, the brightest and most detailed thing): one four-funnel ocean liner model (black hull, white
    upper decks, buff funnels with black tops, rows of portholes, lifeboats on davits, a deck rail). Used for both Olympic and
    Titanic (sister ships look alike); the name is painted on the bow as text: `OLYMPIC` / `TITANIC`. States: sailing,
    side dented/scraped, bow-down tilt, sinking.
  - **hospital ship** variant of the same liner for Britannic: white hull, green band, red crosses, name `BRITANNIC`.
  - **warship**: a grey cruiser with a pointed ram bow, guns covered, name text `HMS HAWKE` on the hull.
  - **iceberg**: a tall white-and-pale-teal faceted berg.
  - **lifeboat**: a white wooden boat with oars; a painted number `16` on its bow.
  - Props: a steward's tray with teacups, a white apron and cap, a nurse's red-cross armband, a calendar/year card,
    a ring lifebuoy for the ending (text `MISS UNSINKABLE`), floating debris, `particle()` spray and smoke with `puffEnv` (PUFF).
- Rooms (a room change is always a camera cut; export `sceneOf`):
  1. `sea`: open ocean with the ships, day or night by beat. The main room.
  2. `deck`: on the liner's promenade deck / corridor (stewardess at work, rail, lifeboats on davits).
  3. `ward`: a hospital-ship ward (white beds in a row, red crosses, portholes) for the nurse in 1916.
  4. `title`: a plain warm backdrop for the big year cards (`1911`, `1912`, `1916`) and the "three ships" line-up, or do these
     as in-world text on the sea set.
- Lite light (`08_PREMIUM_LIGHT.md`): 1911 is a bright pale-blue sunny day; 1912 is a cold, starry night with a deep blue sea
  and the liner's warm orange portholes; 1916 is a hazy grey-blue Aegean morning. Warm ship lights against cold sea keep the
  orange/teal scheme. The ending is a warm golden day.

## Hook

0.00-5.52 s: night, a calm black-blue sea. The big liner `TITANIC` stands bow-down, half under, its portholes still glowing
orange. In the foreground, a small lifeboat; a woman in a stewardess cap sits in it, watching (back three-quarter view,
face high in the frame). On "ডুবতে" the stern lifts. On "আর সেটা তাঁর সবচেয়ে বড় দুর্ভাগ্যও ছিল না।" the camera pushes
in on her calm face and she gives one small knowing look (`gz()` to the camera side): the sinking was not her worst luck.

## Beats

- [hook] 0.00-5.52 s "তিনি Titanic ডুবতে দেখেছিলেন… আর সেটা তাঁর সবচেয়ে বড় দুর্ভাগ্যও ছিল না।" - night sea, the liner TITANIC bow-down and sinking, Violet watching from a lifeboat in the foreground; stern lifts on w(hook,ডুবতে); push in to her face on w(hook,সবচেয়ে).
- [intro] 5.52-9.48 s "Violet Jessop, জাহাজে stewardess-এর কাজ করতেন।" - deck, warm day: Violet in her stewardess cap and apron walks the corridor carrying a tray of teacups; a small name tag `VIOLET JESSOP` lands on w(intro,Violet); she sets a cup down on w(intro,কাজ).
- [olympic] 9.48-12.48 s "1911। তিনি ছিলেন Olympic নামের জাহাজে," - big text card `1911` on w(olympic,1911।); cut to the sunny sea: the liner sails past, camera trucks along the hull to the bow name `OLYMPIC` on w(olympic,Olympic).
- [hawke] 12.48-16.24 s "যখন সেটা একটা British warship, HMS Hawke-এর সঙ্গে" - wide on the sea: a grey warship comes alongside, close; push in to its hull text `HMS HAWKE` on w(hawke,HMS).
- [crash1] 16.24-19.56 s "ধাক্কা খায়। জাহাজ বাঁচল। Violet-ও।" - the warship's ram bow strikes the liner's side on w(crash1,ধাক্কা) (camera shake, spray puff); pull back: the liner stays afloat with a dent on w(crash1,বাঁচল।); cut-in to Violet at the rail, safe, a relieved breath on w(crash1,Violet-ও।).
- [titanic] 19.56-24.80 s "1912। এবার তাঁর duty পড়ল Olympic-এর sister ship-এ… নাম Titanic।" - text card `1912`; then two identical liners side by side in harbour-calm water (OLYMPIC left, the new one right); on w(titanic,sister) the camera arcs to the new ship's bow; its name `TITANIC` is revealed on w(titanic,Titanic।).
- [iceberg] 24.80-28.24 s "Iceberg-এর সঙ্গে ধাক্কা। হিমশীতল সমুদ্র।" - night: the iceberg looms out of the dark; the liner scrapes along it on w(iceberg,ধাক্কা।), ice chunks fall (particle); tilt down to the black, freezing water with frost mist on w(iceberg,হিমশীতল).
- [toll] 28.24-31.03 s "মারা গেলেন 1,500-এরও বেশি মানুষ।" - very wide, quiet: the empty night sea where the ship was, a few floating deck chairs and debris (no bodies, nothing graphic); text `1,500+` fades up on w(toll,1,500-এরও).
- [lifeboat] 31.03-35.60 s "Violet-কে তোলা হল lifeboat নম্বর 16-এ। তিনি আবার বেঁচে গেলেন।" - a sailor helps Violet down into a lifeboat; push in on its painted bow number `16` on w(lifeboat,16-এ।); the boat rows away and dawn light rises on w(lifeboat,বেঁচে).
- [war] 35.60-38.62 s "1916। চলছে World War 1।" - text card `1916`; cut to a hazy grey sea with a distant grey warship silhouette and smoke on the horizon, on w(war,World).
- [britannic] 38.62-43.44 s "Violet এখন nurse, সেই একই পরিবারের তৃতীয় জাহাজে: Britannic।" - ward: Violet now in a nurse's white dress and red-cross armband tucks a blanket on a bed, on w(britannic,nurse,); cut to sea: the white hospital ship with red crosses, push to its bow name `BRITANNIC` on w(britannic,Britannic।).
- [mine] 43.44-47.33 s "একটা বিস্ফোরণ, সম্ভবত mine থেকে, আর জাহাজ ডুবতে শুরু করল।" - a water-spout explosion bursts against the bow on w(mine,বিস্ফোরণ,) (puff/spray via `particle()`); a quick cut-in to a round spiked sea mine bobbing on w(mine,mine); back wide, the ship leans bow-down on w(mine,ডুবতে).
- [jump] 47.33-50.40 s "Violet lifeboat থেকে লাফ দিলেন," - a lifeboat on the water close to the sinking ship's stern; Violet stands, then leaps into the sea on w(jump,লাফ) (splash puff).
- [hit] 50.40-55.12 s "মাথায় জাহাজের নিচের কিছু একটার আঘাত লাগল… তবুও তিনি বেঁচে গেলেন।" - underwater view, blue-green: a dark shape under the ship's hull passes above her; on w(hit,আঘাত) a soft white flash and stars (cartoon bonk, no blood); cut to the surface: she bobs up, is pulled into a boat, coughing but alive on w(hit,বেঁচে).
- [three] 55.12-59.12 s "তিনটে sister ship। তিনটে দুর্ঘটনা। একজনই মহিলা।" - title room: the three ships side by side as little models: OLYMPIC, TITANIC, BRITANNIC, each lighting up on w(three,তিনটে) then a small dent / iceberg / explosion icon over each on w(three,দুর্ঘটনা।); push down to one small Violet figure standing in front on w(three,একজনই).
- [twist] 59.12-62.96 s "আর সবচেয়ে বড় twist? এর পরেও তিনি সমুদ্র ছাড়েননি।" - warm golden day, deck: Violet, back in her stewardess uniform, walks up the gangway onto yet another liner with a small suitcase; on w(twist,ছাড়েননি।) she turns and gives a smile (`gz()` to camera).
- [ending] 62.96-68.24 s "বহু বছর জাহাজে কাজ করে গেছেন। লোকে তাঁকে ডাকত… Miss Unsinkable।" - one take: Violet serving tea on deck as the calendar pages flip by behind her on w(ending,বছর) (time passing); the camera rises past her to a ring lifebuoy on the rail; it lands on the painted text `MISS UNSINKABLE` on w(ending,Miss); slow push. End 0.1-0.3 s after the last word.

## People

Violet Jessop is a real person named in the script. She is shown only as a **generic kit cartoon**, a stylised stewardess and
nurse, not a likeness of the real woman: no photos, no portrait, no attempt at her real face or hair. Her name appears as text
(name tag, lifebuoy) only. HMS Hawke, Olympic, Titanic and Britannic are ships, shown as generic toon models with their names as text.

- **violet**: a new cast entry built from `youngwoman` (round egg head) in a navy stewardess dress, white apron and white cap
  ([intro] to [lifeboat], [twist], [ending]); a nurse variant from `nurse` (white dress, teal trim, red-cross armband) for
  [britannic] to [hit]; one fixed `seed` per walking/rowing appearance; a walker's `pace` = speed / 0.61.
- **sailor/officer**: `mechanic`-style generic man in a navy cap and coat, helping Violet into lifeboat 16 in [lifeboat];
  a rower in the boats in [hook], [lifeboat], [hit]. Fixed `seed`.
- **passengers**: a few generic cartoons (`woman`, `shopper2`, `grandma`, `kid`) in coats in the lifeboats in [hook] and
  [lifeboat]; passengers on deck in [intro] and [ending] (`banker`, `youngman`, `teacher`).
- **patient**: a generic soldier-patient (`man`, in a bed, bandaged arm, no injury shown) in [britannic].
- **warship crew**: tiny generic sailors on the HMS Hawke deck in [hawke], seen only at a distance.
- No one dies on screen; [toll] and [hit] stay non-graphic (empty sea, debris, a cartoon bonk).
- Faces stay out of the caption band (0.62-0.76 of the height) whenever a caption shows: frame faces high (`sy`) or cut.
- Change eye-lines with `gz()`; end any gesture before the camera moves off a person (LIMBPOP).
