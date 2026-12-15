# QA review - 08_only_person_confirmed

Hard checks all pass (out/qa_report.md): AUDIO 2635/2635 packets identical, PCM md5 same as the voice; LENGTH 2064 frames, +0.0 frames; SYNC max 14.3 ms (limit 20); CAPWORDS, BLACK, FLICKER, STUTTER pass. LOUD -17.3 LUFS, peak -0.3 dBFS (the untouched voice; it is not levelled, by rule 1).

## Contact sheet (53 captions)
- Captions are in Bengali script, in script order, 1-3 words each, at about 70 % height. English words and digits stay as written (30 November 1954, Sylacauga, America, Ann Hodges, sofa, radio, meteorite, museum).
- Each beat has one clear subject: the sleeper on the sofa, the meteor in space, the house and date, the roof hole, the 4 KG rock, the radio hit, the hit on the hip, the meteorite, the space/earth shots, the doctor with the bruise chart, the 1ST sign, the REPORT with the PROOF stamp, the landlady/Ann argument, the museum case, and the ending on the empty sofa.
- No face sits under a caption, there is no clipping and no hole in the set. All characters are generic kit cartoons. "Ann Hodges" appears only as text (name sign and report).

## SHIMMER warnings (45). I checked every cluster frame by frame; all of them are real motion, not a flickering surface
- f470-479: debris and a dust puff falling through the hole in the roof (ছাদে).
- f752, f758: the meteorite falling into the frame beside Ann (সোজা Ann-এর).
- f781-804: the cartoon stars spinning around Ann and her arms flailing after the hit (কোমরে লাগল). This is the largest cluster (up to 53 px) and it is all stars and limbs.
- f1204: the purple bruise glow pulsing on the doctor's chart (কিন্তু তিনি).
- f1375-1385: the stamp coming down and the PROOF mark appearing on the report (পাকা প্রমাণ আছে).
- f1531-1532, f1547-1548: the landlady's gesture and blink while she talks (বাড়ির মালকিন বললেন).
- f1683: Ann's speaking gesture (Ann বললেন). f1764: Ann's blink and mouth change (ওটা আমার).
No wall, sign or set surface flickers in any of these frames.

APPROVED 4ce57914c70c53ccc9ed887702f86804
