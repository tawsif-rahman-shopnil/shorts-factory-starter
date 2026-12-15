# build stage failed - 02_17_year_old

The build stage was not done. Nothing in `studio/src/videos/` was created or changed.

## Why

This headless session cannot run shell commands. Every Bash call, even a plain `ls`, was denied automatically ("requires approval, and this session has no approval surface"). The build stage needs the shell for these steps:

1. `cp -R studio/src/videos/_template studio/src/videos/<story>`.
2. `python3 studio/src/engine/tools/timeline.py source/script_marked.txt jobs/02_17_year_old/words.json jobs/02_17_year_old/voice.mp3 .../timeline.ts`.
   CLAUDE.md says "Never edit WORDS by hand", so `timeline.ts` must come from this tool. I cannot write it by hand.
3. `python3 factory.py run 02 --until build` to check the result.

If I wrote the rest of the story by hand without step 2, the story would break the build rules. So I stopped.

## Also check: story folder name

The runner asked for the story at `studio/src/videos/studio`. `plan.md` (## Story) names `studio/src/videos/02_17_year_old`. It looks like the runner reads the first path segment of the `## Story` line ("studio") and not the folder name. Either change that line in `plan.md` to only `02_17_year_old`, or fix how the runner parses it, before the build runs again.

## To fix

Allow Bash for the headless build stage. For example, add `python3`, `cp` and `ls` to the allowed tools in `.claude/settings.json`, or pass `--allowedTools` to `claude -p`. Then run `python3 factory.py run 02 --until build` again.
## 2026-12-13 07:47 - gates failed

```
16 hard gate failures (COPLANAR, PROPVIS) - see jobs/02_17_year_old/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 07:55 - gates failed

```
16 hard gate failures (COPLANAR, PROPVIS) - see jobs/02_17_year_old/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 07:58 - gates failed

```
1 hard gate failures (COPLANAR) - see jobs/02_17_year_old/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 12:06 - qa failed

```
command failed (1): ffprobe -v error -show_entries stream=index,codec_type,codec_name,nb_frames,duration,width,height,pix_fmt,r_frame_rate,sample_rate,channels -show_entries format=duration -of json /Users/74w51f/Downloads/shorts-factory-starter/jobs/02_17_year_old/out/02_17_year_old.mp4
{

}
[mov,mp4,m4a,3gp,3g2,mj2 @ 0x74af038000] moov atom not found
/Users/74w51f/Downloads/shorts-factory-starter/jobs/02_17_year_old/out/02_17_year_old.mp4: Invalid data found when processing input

```

