# Plan - 10_town_that_couldnt

Voice 72.56 s, 137 words, 58 captions, aligner `elevenlabs_tts`, hard checks PASS. Beat times below are the start of each
beat's first word (from `words.json`); the last beat runs to the end of the voice.

## Story

`10_town_that_couldnt`

## Kit

- No existing kit has a medieval European town (grocery is a 1930s shop, downtown a 1930s US block, india and japan are
  elsewhere), so this story builds a **1518 town set** in `set.tsx`, in the kit style (flat toon materials, dark ink outlines
  `#241726`, orange/teal palette, procedural textures). Reuse kit pieces where they fit: lamp-post/sign/barrel/sack props from
  `kits/grocery` and `kits/downtown` (restyled as wooden/iron, no cars, no modern signs).
- Hero props (brightest, most detailed): **the dancing shoes** (worn red leather shoes that get scuffed, then red-tinged at the
  toes for [tired], cartoon and non-graphic) and **the wooden stage** (a raised plank stage with bunting in [stage]/[musicians]).
- Rooms (a room change is always a camera cut; export `sceneOf`):
  1. `square`: a cobbled town square ringed by half-timbered houses (cream plaster, brown beams, steep orange roofs), a
     stone well in the middle, a tall generic gothic church spire behind the roofs. Built out past every camera view (VOID).
  2. `lane`: a narrow cobbled street off the square, house doors, shutters, hanging signs; Frau Troffea's door.
  3. `hall`: the town council chamber, dark wood panels, a long table, candles, a tall window onto the square.
  4. `stage`: the square again, now with the wooden stage, bunting and musicians on it (same set, `square` dressed).
  5. `chapel`: a small stone chapel on a green hill outside town, a path leading up to it, quiet evening light.
  6. `map`: a parchment map card table insert for the place and date.
  7. `study`: an expert's desk with books and a chalkboard, for [hysteria].
- Text cards in the world (only words/numbers from the script): `1518`, `JULY 1518`, `STRASBOURG`, `FRANCE` (map pin),
  `FRAU TROFFEA` (name tag), a head-count tally `10`, `MASS HYSTERIA` (chalkboard), `500` (ending).
- Lite light (`08_PREMIUM_LIGHT.md`): warm summer-afternoon orange on plaster and roofs against teal shadows and sky; the
  council hall candle-warm; the chapel cool evening teal with one warm window. No flicker loops (FLICKER/SHIMMER).

## Hook

0.00-3.36 s: a high wide shot over the orange roofs of the town square, a big `1518` card standing on the cobbles; the camera
cranes down as a whole crowd of tiny cartoon people starts to dance in the square on "নাচতে" (bobbing, arms up), small in frame
and low or high, never in the caption band. Hard cut on "আর" to the doctors.

## Beats

- [hook] 0.00-3.36 s "1518 সালে মানুষ নাচতে শুরু করল…" - square, wide from above: `1518` card on w(hook,1518); crane down; the crowd breaks into dance on w(hook,নাচতে).
- [cure] 3.36-6.08 s "আর ডাক্তারদের চিকিৎসা ছিল: আরও নাচো।" - lane: two cartoon doctors in long dark robes and caps step in on w(cure,ডাক্তারদের), stroke chins, then both point at the dancers and wave "keep going" on w(cure,নাচো।) (gesture ends before the cut).
- [city] 6.08-11.42 s "July 1518, Strasbourg শহর, যেটা আজ France-এ।" - map: a parchment map, card `JULY 1518` on w(city,July); a pin drops with `STRASBOURG` on w(city,Strasbourg); the camera pulls back as the map label `FRANCE` fades in on w(city,France-এ।).
- [troffea] 11.42-16.16 s "Frau Troffea নামে এক মহিলা রাস্তায় বেরিয়ে… নাচতে শুরু করলেন।" - lane: a door opens, the woman steps out, name tag `FRAU TROFFEA` on w(troffea,Frau); she walks into the street on w(troffea,রাস্তায়); push-in to her red shoes as she starts dancing on w(troffea,নাচতে).
- [nomusic] 16.16-19.04 s "কোনো music নেই। কোনো উৎসব নেই।" - square, empty and quiet: she dances alone by the well; an empty bench where musicians would sit on w(nomusic,music); bare windows, no bunting on w(nomusic,উৎসব); neighbours peek from shutters, puzzled.
- [hours] 19.04-24.24 s "তিনি শুধু নেচেই চললেন। ঘণ্টার পর ঘণ্টা। দিনের পর দিন।" - square: locked-off wide, she keeps dancing; shadows sweep round the well like a sundial on w(hours,ঘণ্টার); the sky flips day-night-day (soft fades, not a strobe) on w(hours,দিনের).
- [joined] 24.24-29.15 s "তারপর আরেকজন যোগ দিল। তারপর দশজন। তারপর কয়েক ডজন।" - square: a man drops his sack and joins on w(joined,আরেকজন); camera pulls back, ten dancers and a tally `10` on w(joined,দশজন।); pull back further, dozens on w(joined,ডজন।).
- [hundreds] 29.15-33.36 s "কিছু record অনুযায়ী সংখ্যাটা শত শত-তে পৌঁছেছিল।" - square, high wide: an old scroll record unrolls in the foreground on w(hundreds,record); behind it the whole square fills with hundreds of tiny dancers on w(hundreds,শত).
- [tired] 33.36-37.80 s "মানুষ ক্লান্ত হয়ে পড়ে যেত, পা থেকে রক্ত বেরোত…" - square, low: dancers sag, one sits down hard on w(tired,ক্লান্ত) (`tired`); close on the red shoes, scuffed and red-tinged at the toes on w(tired,পা) (cartoon, non-graphic).
- [nostop] 37.80-39.76 s "তবুও থামতে পারত না।" - square: the sitting dancer's feet keep tapping and he bounces back up, `worried`, on w(nostop,থামতে).
- [officials] 39.76-43.12 s "শহরের কর্তারা কী করলেন? তাঁরা ভাবলেন," - hall: three councillors around the long table on w(officials,কর্তারা); one rubs his head on w(officials,ভাবলেন,) (eye-lines change with `gz()`).
- [cure2] 43.12-47.12 s "এই রোগ নেচেই সারবে। তাই stage বানালেন," - hall then cut to stage: a councillor lifts a finger, `proud`, on w(cure2,নেচেই); cut on w(cure2,stage) to the square, planks slam into place and the wooden stage rises with bunting.
- [musicians] 47.12-50.24 s "musician ডাকলেন… যাতে মানুষ আরও নাচে।" - stage: drummer and piper climb on and play on w(musicians,musician); camera travels down to the crowd, which dances harder on w(musicians,নাচে।) (no SFX or music in the master).
- [worse] 50.24-53.76 s "স্বাভাবিকভাবেই, অবস্থা আরও খারাপ হল।" - square: the crowd swells, more dancers sag and stumble, the councillors on the hall steps cover their faces on w(worse,খারাপ) (`shock`).
- [chapel] 53.76-56.88 s "শেষে মানুষদের একটা ধর্মীয় স্থানে নিয়ে যাওয়া হয়," - chapel: a slow line of tired dancers walks up the hill path to the small chapel on w(chapel,ধর্মীয়), evening light (walkers with fixed `seed` and `pace`).
- [stops] 56.88-59.36 s "আর ধীরে ধীরে এই পাগলামি থামে।" - chapel: the dancers slow and stop one by one on w(stops,ধীরে); the last pair of red shoes goes still on w(stops,থামে।); calm push-in.
- [why] 59.36-62.80 s "কিন্তু আসল কারণ? আজও নিশ্চিত নয়।" - square, empty at dusk: the stage abandoned, bunting limp; the camera rises slowly over the empty square on w(why,কারণ?), then holds on w(why,নিশ্চিত).
- [hysteria] 62.80-67.76 s "কিছু expert বলেন, খিদে আর ভয় থেকে জন্মানো mass hysteria।" - study: an expert at the chalkboard on w(hysteria,expert); an empty bread basket on w(hysteria,খিদে); a dark cloud over little houses on w(hysteria,ভয়); she writes `MASS HYSTERIA` on w(hysteria,mass) (gesture ends before the cut).
- [ending] 67.76-72.56 s "সত্যি হল… 500 বছর পরেও এই রহস্য নেচে চলেছে।" - square, today-calm: cobbles, the well, the red shoes left on the stage edge; `500` card on w(ending,500); slow push-in to the shoes, which give one tiny tap on their own on w(ending,নেচে). End 0.1-0.3 s after the last word.

## People

Frau Troffea is a historical townswoman named in the script, not a public figure; she is shown only as a **generic kit
cartoon**, not a likeness. Her name appears only as text.

- **troffea**: from `baker` (wavy hair, round) recoloured to a plain 1518 look: brown bodice dress, cream apron, a white head
  scarf, the hero red shoes ([troffea]-[hours], then in the crowd).
- **doctors** (2, [cure]): from `preacher` and `magee`, long dark robes and round dark caps, no mustache on one.
- **dancers / crowd**: 10 to a few hundred small generic cartoons from `man`, `woman`, `youngman`, `youngwoman`, `oldman`,
  `kid`, `shopper`, recoloured to simple period clothes (tunics, aprons, scarves, caps); far ones are instanced. Each moving
  person has a fixed `seed`; walkers' `pace` = speed / 0.61.
- **councillors** (3, [officials]-[worse]): from `banker`, `shopper2`, `goldman`, in dark red and black robes with chains.
- **musicians** (2, [musicians]): from `youngman` and `mechanic`, with a drum and a pipe.
- **expert** ([hysteria]): from `teacher` (bun, glasses).
- No real public figures appear. No other people.
- Suffering stays cartoon and non-graphic: sagging, `tired` faces, scuffed red-tinged shoes. Nothing gory.
- Faces stay out of the caption band (0.62-0.76 of the height) whenever a caption shows: use `sy`, or cut instead of craning.
- Change eye-lines with `gz()`; end any gesture before the camera moves off a person (LIMBPOP). Dust puffs use `particle()`
  with `puffEnv` (PUFF).
