# shorts-factory - playbook

A resumable batch tool. Each Bangla voiceover (`inbox/NN.mp3`) plus its script becomes a 1080x1920 Short in `deliver/`.
`python3 factory.py jobs | run NN | run --all | status | redo NN --from <stage>`.
Stages: ingest, align, **plan**, **build**, gates, **stills**, render, mux, **qa**, **seo**, deliver. **Bold** stages are agent work.
In a terminal, choose Claude Code, ChatGPT (Codex), or Google Antigravity before a full run. Use `--manual` to stop at an agent stage and see what it needs. Do that work, then rerun the stage check with `run NN --until <stage>`.

Full runs and batches skip jobs with an existing master in `deliver/<id>/<id>.mp4`. Use `redo NN --from <stage>` to rebuild an exported job.

## Rules that never change

1. The voice file is the master. Never trim, re-time, resample, normalise, denoise or re-encode it.
2. Every MP4 carries the voice with `-c:a copy`. The mux proof (one audio stream, identical packets, identical PCM, video ending within one frame of the voice) runs after every mux, and again in QA.
3. Captions show the script's exact words, in Bengali script, in order, 1-3 words per caption. English words and digits stay as written. Never translate, reword, merge or drop a word.
4. Output is 1080x1920 at 30 fps, H.264 yuv420p, Lite light, the kit caption style (Archivo Black + Noto Sans Bengali 900, centred at 70 % height).
5. Frame f = voice time f/30. Scenes switch on `S(beat)` / `shotAt(f).name`, never on raw seconds.
6. No SFX or music in the master; `"sfx": true` in job.json additionally makes `<id>_sfx.mp4`.
7. Characters are generic kit cartoons, never a likeness of a real person. Show real politicians and other public figures only through posters, ballots or text.
8. SEO text states only what the script states.
9. **Ask the person** before anything that sends their audio to an outside service (aligner `elevenlabs_stt`), spends credit, or deletes their files.
10. Deliver a job only when every hard check passes; list every warning with its frames.

## plan -> jobs/<id>/plan.md

Read `script.txt`, `words.json` and `align_report.md`. Write these sections:
- `## Story`: the story folder name (`studio/src/videos/<story>`), normally the job id.
- `## Kit`: the set kit and its rooms.
- `## Hook`: what the first 2-3 s show.
- `## Beats`: one line per beat, `- [name] start-end s "first words..." - what we see`. Cut every 3-6 s; put a cut on each new idea, place or date. Each beat gets one clear subject.
- `## People`: every character, all of them generic kit cartoons. Real public figures appear only on posters, ballots or text.
- `## Brief` (only when job.json has `brief`, from `factory.py ideas`): how this plan follows the brief's `format`, `hook` and `visual_direction`, which borrow what works in the reference videos (pacing, cut rate, hook pattern, on-screen text moments). Borrow the recipe, never the reference's footage, characters or look; everything is still drawn with the kits under these rules.

## ideas -> research/<rid>/ideas-<n>/ (agent, before jobs exist)

`factory.py research <url>` ranks a channel and writes `research/<rid>/report.md`; `factory.py analytics` writes `research/analytics/latest.md`. `factory.py ideas` gives both to the agent with `factory/prompts/ideate.md`: it writes `analysis.md`, `scripts.md` (the 40-scripts format) and `briefs.json`, checked by `factory.py ideas --check <folder>`. `factory.py adopt <folder>` appends the scripts to `starter/scripts/generated-scripts-bangla.md`, stores the briefs in `generated-briefs.json` and makes the jobs. `factory.py auto <url>` runs research, analytics, ideas, adopt, voice, run and (with `--upload`) the uploaders in one go. Script facts must be checked; a script never copies the reference's words.

## build -> studio/src/videos/<story>/

1. `cp -R studio/src/videos/_template studio/src/videos/<story>`.
2. Mark the beats: write `source/script_marked.txt` with `[beat]` before each beat's first word. Make the timeline with `python3 studio/src/engine/tools/timeline.py source/script_marked.txt jobs/<id>/words.json jobs/<id>/voice.mp3 studio/src/videos/<story>/timeline.ts`. Never edit WORDS by hand.
3. `stage.ts`: people, props and fx per beat. `takes.ts`: one take per cut, keys `K(at, subjects, size, az, el, fov, opts)`. `set.tsx`: the kit.
4. Lessons from Yamaguchi, now checked by the gates:
   - Time motion from `S(beat)` / `w(beat, word)`, never seconds (BEATSYNC). A room change is always a camera cut (TAKESTART; export `sceneOf`).
   - Every moving person gets a fixed `seed` (SEED). A walker's `pace` = speed / 0.61 (PACE).
   - Change the eye-line with `gz()` (GAZESNAP).
   - No gesture from a person the camera has just left (LIMBPOP: an arm flicks into the frame); end a gesture before the camera moves off.
   - Faces stay out of the caption band (0.62-0.76 of the height) while a caption shows (CAPFACE). Use `sy`, or cut instead of craning.
   - Recycled particles go through `particle()` with `puffEnv` (PUFF).
   - Keep parallel faces at least 5 mm apart (COPLANAR). Hero props stay at least 80 % visible and never split by something in front (PROPVIS). Build the set out past every camera view (VOID).

## The ricks-clips skill (the studio's source)

`studio/` is the ricks-clips v3 studio. Its guides and library are copied into `ricks-clips/`; use them for plan, build and stills:
- `ricks-clips/references/03_CAMERA_GRAMMAR.md` (shots, push-ins, travel instead of cutting), `04_SHAPE_GUIDE.md` (characters), `06_CHECKS.md` and `10_STABILITY.md` (logic, framing, stability), `08_PREMIUM_LIGHT.md` (Lite light), `02_STORY_FORMULA.md` (hook and beats).
- `ricks-clips/library/characters/` (20 cast members) and `library/environments/`; kits in `studio/src/engine/kits/` (grocery, downtown, india, japan). Reuse before building; build new sets in the same style (flat toon materials, dark ink outlines, white ball heads). India stories use `kits/india` and the Indian cast.

These skill defaults do NOT apply here; this playbook's rules win: no gain levelling or `transcribe.py prep` (the voice is never touched), no SFX in the master (only the `"sfx": true` copy), captions are Bengali script exactly as in script.txt (not Roman Hindi), render locally through the runner (not the cloud sandbox or `render.command`).

## gates (automatic)

`gates.ts` checks plus the browser probe on stills (VOID, COPLANAR, PROPVIS, LIMBPOP), and checks that the story matches the job's voice and words. Fix every hard failure in the story; `run NN` again. Read `jobs/<id>/gates_report.md`.

## stills -> jobs/<id>/stills_review.md

Look at `stills_sheet.jpg` (each beat's opening and middle). Check that each beat reads at phone size and its subject is clear. Check there is no face under a caption, no clipping, no hole in the set, and no likeness of a real person. Fix the story if needed. When it is good, write notes plus the line `APPROVED <md5>` the runner printed.

## qa -> jobs/<id>/qa_review.md

The runner checks AUDIO, LENGTH, SYNC (±20 ms), CAPWORDS, BLACK, FLICKER and STUTTER (hard), plus SHIMMER and LOUD (warnings). Look at `out/<id>_sheet.jpg` (one frame per caption) and `out/qa_report.md`. Explain every warning with its frames (a blink is fine; a wall that flickers is not). Then sign with `APPROVED <md5>`.

## seo -> jobs/<id>/seo_draft.json

Facts only from the script. Write `seo_draft.json` with `hook`, `title_options` (3, at most 70 characters, the hook in the first 40), `caption` (2-3 teaser lines that keep the ending, then one question or follow line; under 300 characters; no hashtags in it), `hashtags` (3-5 after `seo_base.json` is merged) and `keywords` (10-15: Bangla, English, Banglish). `python3 -m factory.seo_check NN` must pass; every number must be in the script. The stage then writes `seo.json` and `out/<id>_seo.md`.

## voice (when a job has no voiceover)

`ingest` makes `inbox/NN.mp3` with ElevenLabs Text to Speech (`factory/voice.py`) only when the person has agreed: config `"tts": {"consent": true, "voice_id": ...}` and `ELEVENLABS_API_KEY` in the environment. It spends credit. Never switch consent on yourself. The returned character times (`tts_alignment.json`) time the captions exactly (aligner `elevenlabs_tts`).

## Headless

Choose the agent once per run or pass `--provider claude`, `--provider chatgpt`, or `--provider antigravity`. Each agent stage receives `factory/prompts/<stage>.md` and writes a JSON or JSONL log under `jobs/<id>/log/`. In a script, `--headless` uses Claude unless you specify a provider. Agent stage checks using `run NN --until <stage>` run in manual mode by default so the outer run can verify the result.
