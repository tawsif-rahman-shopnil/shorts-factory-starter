# Plan - 02_17_year_old

Voice 59.92 s, 132 words, aligner `elevenlabs_tts` (hard checks PASS). Times below are from `words.json`.
Title (job.json): The 17-Year-Old Who Fell 3 km From the Sky and Walked Out of the Amazon.

## Story

`studio/src/videos/02_17_year_old`

## Kit

The kits I could see from the template (`engine/kits/grocery/store`, `engine/kits/downtown/town` + `street`) do not fit a sky/jungle story. If `engine/kits/` has a jungle/outdoor kit, use it; otherwise build these rooms as story props in `set.tsx`, each one built out past every camera view (VOID):

- **sky**: storm cloud dome (dark, lightning flashes timed from `S(beat)`), the plane (generic kit-style airliner, no real airline livery), a row of seats that breaks off. Needs a full cloud dome above and below because the camera looks down during the fall.
- **canopy**: dense Amazon treetops seen from above/side, the seat crashing through leaves.
- **jungle**: forest floor clearing with vines, ferns, a small stream (`জলধারা`) running downhill, mud, rain fx, insects (particles through `particle()` + `puffEnv`).
- **memory**: warm-lit simple home/study for the father flashback (desk, notebook, a drawn map of a stream flowing down to a hut). Softer grade so it reads as the past.
- **river**: riverbank with a moored boat (`নৌকো`) and a small hut (`কুঁড়েঘর`).

Every room change is a camera cut (TAKESTART).

## Hook

0-2.4 s: big date card "24 December 1971" over a small plane flying into black storm clouds, lightning flickering inside the clouds. By 2.6 s ("Peru-র আকাশে") the card clears and the plane fills the frame against the storm.

## Beats

- [storm] 0.00-5.68 s "24 December 1971। Peru-র আকাশে..." - date card, then the plane pushed around inside a storm over Peru (sky).
- [bolt] 6.08-8.88 s "বাজ পড়ে… আর plane..." - lightning hits on `বাজ`; the plane breaks apart mid-air on `ভেঙে` (sky).
- [fall] 9.28-15.04 s "17 বছরের Juliane Koepcke..." - the girl, strapped in her seat, falling; a height bar counts down "3 km" on `3 কিলোমিটার` (sky, camera looking down past her).
- [alone] 15.52-18.00 s "চারপাশে আর কোনো plane নেই..." - wide empty sky, no plane anywhere, just wind streaks around the small falling seat (sky).
- [canopy] 18.32-20.48 s "সে পড়ল Amazon-এর ঘন জঙ্গলে..." - seat drops into the dense green treetops, leaves burst (canopy).
- [wake] 20.88-23.28 s "আর জ্ঞান ফিরতেই দেখল..." - on the forest floor her eyes open, she sits up: alive (jungle).
- [hurt] 23.65-27.44 s "Collarbone ভাঙা, একটা চোখ ফোলা..." - three quick reads on one shot: hand to collarbone, swollen eye, one bare foot / lone shoe (jungle).
- [92] 27.73-30.64 s "Plane-এ ছিল 92 জন..." - text card "92" with a grid of 92 seat icons that go dark, one stays lit on `বাঁচল শুধু সে` (graphic / sky).
- [fight] 31.12-32.84 s "এবার শুরু হল আসল লড়াই।" - she stands alone in the huge jungle, small in frame (jungle).
- [father] 33.12-35.76 s "তার biologist বাবা একটা কথা..." - flashback: her father, a biologist, at a desk talking to her (memory).
- [advice] 36.16-41.58 s "\"জঙ্গলে হারিয়ে গেলে জল খোঁজো..." - his drawn map: water on `জল খোঁজো`, arrow downhill on `নিচের দিকে বয়`, little people/hut at the bottom on `নিচে মানুষ` (memory).
- [stream] 42.16-45.01 s "Juliane একটা ছোট্ট জলধারা..." - she walks along a small stream, following it downhill (jungle).
- [days] 45.28-49.00 s "পোকা, বৃষ্টি, খিদে… দিনের পর দিন।" - insects on `পোকা`, rain on `বৃষ্টি`, she holds her stomach on `খিদে`; day-and-night cycle on `দিনের পর দিন` (jungle).
- [boat] 49.08-52.28 s "দশম দিনে সে একটা নৌকো..." - "Day 10" text; she reaches a riverbank and sees a boat, then a hut (river).
- [rescue] 52.56-55.76 s "পরদিন সেখানে ফেরা কাঠুরেরা..." - next day, woodcutters walk back to the hut and find her; they help her up (river).
- [line] 55.92-59.92 s "আকাশ থেকে পড়া একটা মেয়েকে..." - callback: falling-seat image from the sky, then the father's line ("জল নিচের দিকে বয়") over the stream; end on her by the water (sky -> jungle).

## People

All generic kit cartoons; no likeness of any real person (Juliane, her father and the woodcutters are real people, so they are drawn as generic kit characters only; their names appear only as caption/text).

- **Girl (Juliane)**: generic kit teen girl, 17, simple dress, one shoe lost after the fall; later muddy and tired. Walker in [stream]/[days]: fixed `seed`, `pace` = speed / 0.61.
- **Father**: generic kit adult man, biologist look (glasses, field shirt), only in [father]/[advice] flashback.
- **Woodcutters**: 2-3 generic kit adult men with axes/tools, only in [rescue]. Walkers: fixed `seed`s.
- **Other passengers**: not shown as people; shown only as the 92 seat icons in [92].
- No real public figures in this story.
