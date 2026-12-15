# build - 03_soldier_kept_fighting: not done

## Why

This headless session could not run any shell command. Every Bash call (even a plain `ls`) was refused because it needed
approval and no one was there to give it. The build stage needs the shell for steps that cannot be done another way:

1. `cp -R studio/src/videos/_template studio/src/videos/03_soldier_kept_fighting` (copy the template).
2. `python3 studio/src/engine/tools/timeline.py ...` to make `timeline.ts`. CLAUDE.md says "Never edit WORDS by hand",
   so writing timeline.ts myself would break a build rule.
3. `python3 factory.py run 03 --until build` to check the result.

Nothing was changed in the story folder. It was not created, so a later `cp -R` of the template works as usual.
No audio was sent anywhere, no credit was spent and no files were deleted.

## To fix

Run the build again with Bash allowed, for example by allowing `cp`, `python3` and `ls` in `.claude/settings.json`
for headless runs, or run this stage interactively.

## Work ready for the next try: source/script_marked.txt

The beat marks below follow plan.md. The words are the script's, unchanged.

```
[hook] World War 2 শেষ হয়েছিল 1945 সালে।
[alone] কিন্তু একজন মানুষকে কেউ সেটা জানায়ইনি… পরের 29 বছর ধরে।
[officer] Hiroo Onoda, Japan-এর এক officer। [island] 1944 সালে তাঁকে Philippines-এর Lubang Island-এ পাঠানো হয়, [order] order ছিল: "কখনো surrender করবে না।"
[leaflets] War শেষ হল। প্লেন থেকে leaflet ফেলা হল: "War is over।"
[trick] Onoda ভাবলেন… এটা শত্রুর চাল।
তিনি জঙ্গলে লুকিয়ে রইলেন। [years] বছর কেটে গেল। সঙ্গীরা একে একে চলে গেল বা মারা গেল।
[decades] 1950-এর দশক, 1960-এর দশক… [world] দুনিয়া বদলে গেল। TV এল, মানুষ চাঁদে পা রাখল।
[holdout] Onoda তখনও জঙ্গলে, নিজের war লড়ে যাচ্ছেন।
[traveller] 1974 সালে এক তরুণ Japanese traveller, Norio Suzuki, তাঁকে খুঁজে বের করেন।
[condition] Onoda বললেন: "আমি তখনই অস্ত্র নামাব… [commander] যখন আমার commander আমাকে order দেবেন।"
[return] তাই Japan থেকে তাঁর পুরোনো commander-কে নিয়ে আসা হল।
[reading] তিনি order পড়ে শোনালেন। আর 29 বছর পর… [rifle] Onoda নিজের rifle নামিয়ে রাখলেন।
[ending] ভাবুন… একটা order, যেটা ফিরিয়ে নিতে লেগে গেল 29 বছর।
```
## 2026-12-13 08:09 - gates failed

```
gates.ts did not run:
/Users/74w51f/Downloads/shorts-factory-starter/studio/src/engine/core/clock.ts:42
  throw new Error(`word ${word}#${n} not in shot ${shot}`);
        ^

Error: word test#1 not in shot intro
    at T (/Users/74w51f/Downloads/shorts-factory-starter/studio/src/engine/core/clock.ts:42:9)
    at R (/Users/74w51f/Downloads/shorts-factory-starter/studio/src/videos/03_soldier_kept_fighting/takes.ts:9:7)
    at Object.<anonymous> (/Users/74w51f/Downloads/shorts-factory-starter/studio/src/videos/03_soldier_kept_fighting/takes.ts:14:34)
    at Module._compile (node:internal/modules/cjs/loader:1934:14)
    at Object.transformer (/Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/register-B1c7OH6V.cjs:22:2188)
    at Module.load (node:internal/modules/cjs/loader:1656:32)
    at Module._load (node:internal/modules/cjs/loader:1448:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.require (node:internal/modules/cjs/loader:1679:12)
    at require (node:internal/modules/helpers:196:16)

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 08:18 - build failed

```
headless build run failed (exit 1): You've hit your 5-hour limit · resets 12pm (Asia/Dhaka)
```

## 2026-12-13 12:06 - gates failed

```
gates.ts did not run:
/Users/74w51f/Downloads/shorts-factory-starter/studio/src/engine/core/clock.ts:42
  throw new Error(`word ${word}#${n} not in shot ${shot}`);
        ^

Error: word test#1 not in shot intro
    at T (/Users/74w51f/Downloads/shorts-factory-starter/studio/src/engine/core/clock.ts:42:9)
    at R (/Users/74w51f/Downloads/shorts-factory-starter/studio/src/videos/03_soldier_kept_fighting/takes.ts:9:7)
    at Object.<anonymous> (/Users/74w51f/Downloads/shorts-factory-starter/studio/src/videos/03_soldier_kept_fighting/takes.ts:14:34)
    at Module._compile (node:internal/modules/cjs/loader:1934:14)
    at Object.transformer (/Users/74w51f/Downloads/shorts-factory-starter/studio/node_modules/tsx/dist/register-B1c7OH6V.cjs:22:2188)
    at Module.load (node:internal/modules/cjs/loader:1656:32)
    at Module._load (node:internal/modules/cjs/loader:1448:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.require (node:internal/modules/cjs/loader:1679:12)
    at require (node:internal/modules/helpers:196:16)

Node.js v26.8.2

```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 12:09 - gates failed

```
49 hard gate failures (CAMIN, CAMJUMP, CAPFACE, OCCL, PROPVIS, VOID) - see jobs/03_soldier_kept_fighting/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 12:13 - gates failed

```
11 hard gate failures (CAMJUMP, CAPFACE, PROPVIS) - see jobs/03_soldier_kept_fighting/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 12:16 - gates failed

```
2 hard gate failures (PROPVIS) - see jobs/03_soldier_kept_fighting/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

## 2026-12-13 12:22 - gates failed

```
27 hard gate failures (CAMIN) - see jobs/03_soldier_kept_fighting/gates_report.md; back to build
```

A hard gate failure sends the job back to build: fix the story, then run again.

