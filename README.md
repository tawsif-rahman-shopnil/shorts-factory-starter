# shorts-factory

One tool from idea to upload. Give it a video or channel link from any platform (YouTube, TikTok, Facebook, Instagram, X and others) and it:

1. **Researches** the link: ranks the channel's videos by views and decides what to learn from. If the linked video is in the channel's top quarter, it becomes the main reference. Otherwise the channel's best videos are used.
2. **Reads your own channels**: YouTube Analytics and Facebook Page insights show which of your videos, story types, lengths and posting hours work.
3. **Writes new Bangla scripts** with your chosen AI agent (Claude Code, ChatGPT/Codex or Google Antigravity). The scripts follow the references' hook, format, pace and length, with new topics and checked facts.
4. **Makes the voiceover** with ElevenLabs. It asks before spending credit.
5. **Makes the video**: a 1080x1920 Short with word-synced Bangla captions, checked and signed off (plan, build, gates, stills, render, mux, QA, SEO, deliver).
6. **Uploads** to YouTube Shorts and Facebook Reels, either immediately or on a schedule.

```text
link ─► research ─► analytics ─► ideas ─► adopt ─► voice ─► run ─► upload
        (yt-dlp)    (YT + FB)    (agent)  (jobs)  (11Labs) (studio) (YT / FB)
```

**Tutorial video:** a walkthrough of setup on macOS and Windows, every login, and the commands from idea to upload. Make it with `python3 tutorial/make_tutorial.py`; it is written to `tutorial/shorts-factory-tutorial.mp4` (not in git, like every video).

Every step is also its own command, so you can stop, read and edit anywhere along the way.

### macOS or Windows

Everything works on both. Commands in this guide are written for **macOS Terminal**. On **Windows**, use **PowerShell** and change three things:

| | macOS (Terminal) | Windows (PowerShell) |
|---|---|---|
| run Python | `python3 factory.py ...` | `python factory.py ...` |
| continue a long command on the next line | `\` at the end of the line | `` ` `` (backtick) at the end of the line |
| your private key folder | `~/.config/shorts-factory/` | `C:\Users\<you>\.config\shorts-factory\` |

Everything else (`factory.py`, `youtube_upload.py`, `facebook_upload.py`, `git`, `claude`, `codex`, `agy`, `ffmpeg`) is typed the same way. Run each command from the project folder:

```sh
cd path/to/shorts-factory-starter
```

---

## 1. Setup (once)

The project needs Python 3.10 or newer (3.12 recommended), ffmpeg, Node.js **22**, deno (lets yt-dlp read YouTube) and git with git-lfs.

> **Use Node 22.** Newer Node versions (26 and up) make the renderer hang at "setting up the headless browser".

### macOS

Install [Homebrew](https://brew.sh) first if you don't have it, then:

```sh
brew install python@3.12 ffmpeg node@22 deno git git-lfs
echo 'export PATH="/opt/homebrew/opt/node@22/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc
node --version                                  # v22.x
git lfs install
python3.12 -m venv .venv
.venv/bin/pip install -r requirements.txt
cd studio && npm ci && cd ..
```

### Windows

Open **PowerShell** (Start menu → type `PowerShell`). `winget` is built into Windows 10 and 11.

```powershell
winget install Python.Python.3.12 Gyan.FFmpeg DenoLand.Deno Git.Git CoreyButler.NVMforWindows
```

Close PowerShell and open a new window so the new programs are found, then:

```powershell
nvm install 22
nvm use 22
node --version                                  # v22.x
git lfs install
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned   # once: lets PowerShell run the install scripts below
py -3.12 -m venv .venv
.venv\Scripts\pip install -r requirements.txt
cd studio; npm ci; cd ..
```

Turn on long file paths once (the studio has deep folders): run PowerShell **as administrator** and paste:

```powershell
New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name LongPathsEnabled -Value 1 -PropertyType DWORD -Force
git config --global core.longpaths true
```

### Both

`factory.py` and the uploaders switch into `.venv` by themselves (and into UTF-8 mode on Windows, which Bangla text needs), so you never have to activate it.

Optional: local transcripts for reference videos that have no subtitles (`--transcribe`):

```sh
.venv/bin/pip install faster-whisper            # Windows: .venv\Scripts\pip install faster-whisper
```

Then log in to the services you use: [section 2](#2-log-in-to-every-service-tutorial).

---

## 2. Log in to every service (tutorial)

The factory talks to six services. You log in to each one **once per computer**. After that, every command finds the login on its own.

| service | used for | how you log in | where the login is kept |
|---|---|---|---|
| Claude Code | writing scripts, plan, build, stills, QA, SEO | `claude auth login` (browser) | Claude Code's own store (macOS Keychain / Windows Credential Manager) |
| ChatGPT (Codex) | the same agent work, as an alternative | `codex login` (browser) | `~/.codex/` |
| Google Antigravity (Gemini) | the same agent work, as an alternative | run `agy` and choose Google sign-in | the system keychain |
| ElevenLabs | Bangla voiceovers | `python3 factory.py keys set elevenlabs` | `~/.config/shorts-factory/elevenlabs.env` |
| YouTube | uploads, captions, analytics | `python3 youtube_upload.py login` and `python3 factory.py analytics login` (browser) | `~/.config/shorts-factory/*.json` |
| Facebook | Reels uploads, Page insights | `python3 factory.py keys set facebook` | `~/.config/shorts-factory/facebook.env` |

You need **one** of the three AI agents, not all of them. Everything else is only needed for the step that uses it: no ElevenLabs key if you record your own voice, and no YouTube or Facebook login if you upload by hand.

> **None of these logins can reach GitHub.** They all live outside the project folder, in your home folder (`~/.config/shorts-factory/`, `~/.codex/`, the keychain). Git only sees files inside the project. `.gitignore` also blocks `*.env`, `client_secret*.json`, `*_token.json` and `cookies.txt`, in case one is ever copied in. Section 2.8 shows how to check.

`~` means your home folder: `/Users/<you>` on macOS, `C:\Users\<you>` on Windows. Every `*.env` file in `~/.config/shorts-factory/` is read automatically by `factory.py` and `facebook_upload.py`, so you never need to set keys again in a new window. A value you set yourself in the terminal still wins.

**Never paste a key into a chat, an issue, a commit or a file in this project.** `factory.py keys set` asks for it at a hidden prompt: nothing shows on screen and nothing lands in your shell history. See what is saved (masked) with:

```sh
python3 factory.py keys
```

### 2.1 Claude Code (recommended agent)

Install it, then sign in with your Claude account (Pro, Max, Team or Enterprise) or an Anthropic Console account.

macOS:

```sh
curl -fsSL https://claude.ai/install.sh | bash
```

Windows (PowerShell):

```powershell
irm https://claude.ai/install.ps1 | iex
```

Both, then:

```sh
claude auth login                                   # opens the browser; approve, then return to the terminal
claude auth status                                  # shows who is signed in
```

The factory runs Claude headless (`claude -p ...`) with the `opus` model. It uses this same login; there is no separate key to set. Pick it in the menu or pass `--provider claude`.

If you installed it with npm (`npm install -g @anthropic-ai/claude-code`) and `claude` later fails with `Exec format error` or `claude native binary not installed`, an npm update skipped its install step. Repair it with:

```sh
node "$(npm root -g)/@anthropic-ai/claude-code/install.cjs"        # Windows: node "$(npm root -g)\@anthropic-ai\claude-code\install.cjs"
claude --version
```

Sign out with `claude auth logout`.

### 2.2 ChatGPT (Codex CLI)

Same on macOS and Windows (needs Node from section 1):

```sh
npm install -g @openai/codex
codex login                     # browser sign-in with your ChatGPT account
codex login --device-auth       # alternative: a code to type at a web page (for a remote or SSH machine)
codex login status              # shows how you are signed in
```

To use an OpenAI API key instead of your ChatGPT plan (billed per use), save it with `python3 factory.py keys set openai`, then:

```sh
printenv OPENAI_API_KEY | codex login --with-api-key            # Windows: $env:OPENAI_API_KEY | codex login --with-api-key
```

Run with `--provider chatgpt`. The model is set in `factory/agents.py`; override it with `--model`. Sign out with `codex logout`.

### 2.3 Google Antigravity (Gemini)

macOS:

```sh
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

Windows (PowerShell):

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

Both, then:

```sh
agy --version
agy                             # first launch: choose "Sign in with Google", approve in the browser, paste the code back if asked
agy models                      # lists the Gemini models your account can use
```

There is no `agy login` command: signing in happens the first time you start `agy`. Type `/exit` to leave it. The factory picks the newest Gemini model from `agy models` automatically; pass `--model <id>` to choose one. Run with `--provider antigravity`. Sign out by typing `/logout` inside `agy`.

### 2.4 ElevenLabs (voiceovers)

1. Sign in at [elevenlabs.io](https://elevenlabs.io), open **Developers → API Keys**, click **Create API key**, give it a name, and copy it. The key is shown only once.
2. Save it. Paste at the hidden prompt and press Enter (nothing appears while you paste; that is normal):

   ```sh
   python3 factory.py keys set elevenlabs
   ```

3. Check it works and see your balance (this spends nothing):

   ```sh
   python3 factory.py voice --voices           # your voices and their ids
   python3 factory.py voice --all --dry-run    # cost of the missing voiceovers + your balance
   ```

4. Put the voice you want in `config.json` under `"tts": {"voice_id": "..."}`. `"consent": true` there means you agree that the factory may spend credit; it still shows the cost and asks first unless you pass `--yes`.

About one character of script costs one credit. If a key is ever exposed, delete it on the same API Keys page, create a new one, and run step 2 again.

### 2.5 YouTube (uploads and analytics)

YouTube needs a free Google Cloud project that "owns" the app you sign in to. You do this once.

1. Open [console.cloud.google.com](https://console.cloud.google.com/), sign in with the Google account that owns your channel, and **create a project** (any name, e.g. `shorts-factory`).
2. **APIs & Services → Library**: search for and **Enable** both **YouTube Data API v3** and **YouTube Analytics API**.
3. **APIs & Services → OAuth consent screen** (also called **Google Auth Platform**): choose **External**, fill in the app name and your email, and under **Audience → Test users** add your own Google account.
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, application type **Desktop app**. Click **Download JSON**.
5. Move that file into the private folder.

   macOS:

   ```sh
   mkdir -p ~/.config/shorts-factory
   mv ~/Downloads/client_secret_*.json ~/.config/shorts-factory/client_secret.json
   chmod 600 ~/.config/shorts-factory/client_secret.json
   ```

   Windows (PowerShell):

   ```powershell
   New-Item -ItemType Directory -Force "$HOME\.config\shorts-factory" | Out-Null
   Move-Item "$HOME\Downloads\client_secret_*.json" "$HOME\.config\shorts-factory\client_secret.json"
   ```

6. Sign in twice. Each opens the browser: pick your channel's account, click **Continue** past the "Google hasn't verified this app" warning (it is your own app), and allow access.

   ```sh
   python3 youtube_upload.py login         # upload + captions; prints "signed in; channel: <name>"
   python3 factory.py analytics login      # read-only analytics, kept in a separate token
   ```

7. Check:

   ```sh
   python3 youtube_upload.py list          # your finished videos and their YouTube state
   python3 factory.py analytics --only youtube
   ```

The sign-ins are saved as `youtube_token.json` and `youtube_analytics_token.json` in `~/.config/shorts-factory/`.

- **"Token has been expired or revoked"**: while the app is in **Testing**, Google ends sign-ins after 7 days. Run the two login commands again, or set the consent screen's publishing status to **In production**.
- **Wrong channel**: delete `youtube_token.json` from the private folder and log in again, choosing the right account or Brand Account.
- **Sign out**: delete the two token files, and remove the app at [myaccount.google.com/permissions](https://myaccount.google.com/permissions).

### 2.6 Facebook (Reels and Page insights)

Facebook uses a **Page access token**: a long code that lets the uploader post to your Page.

1. Sign in to Facebook with the account that manages your Page, and open the [Graph API Explorer](https://developers.facebook.com/tools/explorer/).
2. In **Meta App**, pick your app. If you have none, [create a Meta app](https://developers.facebook.com/apps/creation/) with the **Manage everything on your Page** use case.
3. Under **Permissions**, add `pages_show_list`, `pages_read_engagement`, `pages_manage_posts` and (for analytics) `read_insights`. Click **Generate Access Token** and allow access to your Page.
4. Make the token long-lived: open the [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/), paste the token, click **Debug**, then **Extend Access Token**, and copy the new token back into the Explorer's token field.
5. In the Explorer, leave **GET**, run `me/accounts?fields=id,name,access_token` and click **Submit**. Copy the `access_token` shown under your Page's name, and note its `id`. A Page token made from a long-lived token does not expire.
6. Save both. The token prompt is hidden; for the Page id, press Enter to keep `61597389759989` or type your own:

   ```sh
   python3 factory.py keys set facebook
   ```

7. Check:

   ```sh
   python3 facebook_upload.py list                 # finished videos and their Facebook state
   python3 factory.py analytics --only facebook
   ```

Without a saved token, `facebook_upload.py` asks for it at a hidden prompt each time. If Facebook says the session is invalid, the token was revoked (for example after a password change): repeat steps 3-6. To sign out, remove the app under Facebook **Settings → Business integrations** and run `python3 factory.py keys remove facebook`.

### 2.7 Check every login at once

```sh
claude auth status
codex login status
agy --version
python3 factory.py keys                            # ElevenLabs / Facebook keys (masked)
python3 factory.py voice --all --dry-run           # ElevenLabs balance
python3 youtube_upload.py list                     # YouTube
python3 facebook_upload.py list                    # Facebook
```

### 2.8 Make sure no login goes to GitHub

Before every `git push`, both of these should print nothing.

macOS:

```sh
git ls-files | grep -iE 'secret|token|\.env$|cookies'
```

Windows (PowerShell):

```powershell
git ls-files | Select-String -Pattern 'secret|token|\.env$|cookies'
```

Both:

```sh
git grep -nE '(^|["= ])(sk_[0-9a-f]{40}|EAA[A-Za-z0-9]{60}|GOCSPX-|sk-ant-|sk-proj-)' -- . ':!studio/node_modules' ':!README.md'
```

And this should name the `.gitignore` rule that blocks each key file, if one was ever copied into the project:

```sh
git check-ignore -v client_secret.json youtube_token.json elevenlabs.env
```

If a key ever does get committed, deleting the file is not enough: the key stays in git history. Revoke the key at the service first (it is then useless), then make a new one.

---

## 3. One command: link to finished video

Make one new video modelled on a link. The steps are research, your analytics, the script, the voice and the video. The run stops before uploading.

```sh
python3 factory.py auto "https://www.youtube.com/shorts/VIDEO_ID"
```

Make 3 videos from a TikTok profile, then publish them publicly on YouTube and Facebook:

```sh
python3 factory.py auto "https://www.tiktok.com/@someone" --count 3 --upload youtube,facebook --privacy public
```

Schedule the upload instead of publishing now:

```sh
python3 factory.py auto "https://www.facebook.com/reel/123456789" --upload youtube,facebook --publish-at "2026-12-22 18:00"
```

Use no link. Write scripts from your own channel's winners:

```sh
python3 factory.py auto --analytics-only --count 2
```

Read the scripts before any credit is spent or any video is made:

```sh
python3 factory.py auto "https://www.youtube.com/@channel" --count 3 --review
```

Run unattended, for example from cron. Choose the agent, agree to the voice credit and publish:

```sh
python3 factory.py auto "https://www.youtube.com/@channel" --provider claude --yes --upload youtube --privacy public
```

Useful `auto` options:

| option | what it does |
|---|---|
| `--count N` | how many new videos (default 1) |
| `--provider`, `--model` | agent choice without the menu |
| `--notes "..."` | extra direction for the writer, e.g. `"space topics, under 50 s"` |
| `--no-analytics` | ignore your channels |
| `--scan 120`, `--top 3` | how many channel videos to rank and how many references to study |
| `--transcribe` | local Whisper transcript when a reference has no subtitles |
| `--review` | stop after the scripts and ask |
| `--yes` | spend ElevenLabs credit without asking |
| `--until <stage>` | stop each video after a stage (e.g. `plan`) |
| `--upload youtube,facebook` | upload finished videos (default: no upload) |
| `--privacy private\|unlisted\|public` | YouTube privacy. `public` also publishes the Facebook Reel, which otherwise stays a draft |
| `--publish-at "YYYY-MM-DD HH:MM"` | schedule on both platforms |

---

## 4. Step by step

### 4.1 Research a link

Any video, channel, profile or playlist link that [yt-dlp](https://github.com/yt-dlp/yt-dlp) can read works.

```sh
python3 factory.py research "https://www.youtube.com/shorts/VIDEO_ID"
python3 factory.py research "https://www.youtube.com/@channel/shorts" --scan 200 --top 5
python3 factory.py research "https://www.tiktok.com/@someone"
```

It writes `research/<rid>/report.md` (human-readable) and `research/<rid>/research.json`. Both contain the channel stats, the top videos by views and views per day, the decision, and for each reference its title, hook, transcript, hashtags, length, words per second and engagement.

Some sites (Instagram, private or age-restricted videos) need a signed-in browser session:

```sh
export SF_COOKIES_FROM_BROWSER=chrome        # or: export SF_COOKIES=/path/to/cookies.txt
```

Facebook and Instagram often don't list a profile's videos. In that case the linked video alone becomes the reference.

### 4.2 Read your channel analytics

```sh
python3 factory.py analytics                    # YouTube + Facebook, last 90 days
python3 factory.py analytics --days 28 --only youtube
```

This writes `research/analytics/latest.md`, which lists your winners, weakest videos, and average views and % watched by story type, length, weekday and hour. Videos are matched to their factory jobs through `deliver/<id>/youtube.json` and `facebook.json`.

### 4.3 Write scripts

```sh
python3 factory.py ideas                        # latest research run + latest analytics, 3 scripts
python3 factory.py ideas 20261217-1650_channel --count 5 --notes "history only"
python3 factory.py ideas --analytics-only --count 3
```

The agent writes `research/<rid>/ideas-<n>/`:
- `analysis.md`: why the references win (hook, structure, pace, ending)
- `scripts.md`: new Bangla scripts in the house format, 110-160 words each
- `briefs.json`: each script's format, hook, visual direction, references and fact sources

Check a folder yourself after editing it:

```sh
python3 factory.py ideas --check research/<rid>/ideas-1
```

### 4.4 Turn scripts into jobs

```sh
python3 factory.py adopt research/<rid>/ideas-1             # all scripts
python3 factory.py adopt research/<rid>/ideas-1 --pick 1,3  # only scripts 1 and 3
```

Adopted scripts are appended to `starter/scripts/generated-scripts-bangla.md` with the next free job numbers. Their briefs go to `generated-briefs.json` and into each `jobs/<id>/job.json`, where the plan and build stages follow them. To change a script, edit it in that file and run:

```sh
python3 factory.py jobs
```

### 4.5 Make the voiceovers

Preview the cost:

```sh
python3 factory.py voice --all --dry-run
```

Make one voiceover, or every missing one:

```sh
python3 factory.py voice 41
python3 factory.py voice --all
```

To use your own recording instead, put it in `inbox/` as `NN.mp3`, e.g. `inbox/41.mp3`. The voice file is never edited.

### 4.6 Make the videos

```sh
python3 factory.py status                       # every job and its last stage
python3 factory.py run 41                       # one job (asks which agent)
python3 factory.py run --all                    # every job without a finished video
python3 factory.py run --all --provider chatgpt
python3 factory.py run 41 --until plan          # stop after a stage to inspect it
python3 factory.py redo 41 --from render        # rebuild an exported video
```

The finished master is `deliver/<id>/<id>.mp4`, with `.srt` captions, `seo.json` and a report. See `CLAUDE.md` for what each stage checks.

---

## 5. What the videos look like

The scripts copy the reference's recipe: its format (story, countdown, myth vs fact, question and answer, POV, what-if), hook pattern, pace and length. Each job's `brief.visual_direction` carries the reference's pacing, cut rate and on-screen-text moments into the plan and build stages.

The pictures are always drawn by the studio: generic toon characters in Three.js sets (grocery, downtown, India, Japan kits, and new sets built in the same style), with Bangla captions. The factory never reuses the reference's footage, characters or look, and real people appear only as names, posters or text.

---

## 6. Folders

| path | what | in git |
|---|---|---|
| `research/<rid>/` | link research, ideas folders | yes (reports and scripts) |
| `research/<rid>/media/` | reference audio for `--transcribe` | no |
| `research/analytics/` | your channel analytics snapshots | yes |
| `starter/scripts/` | the 40 original scripts + generated scripts and briefs | yes |
| `inbox/NN.mp3` | voiceovers (the master audio) | **no** (`.gitignore`) |
| `jobs/<id>/` | each job's script, timings, plan, stills, renders, reviews, logs | **no** (`.gitignore`); `python3 factory.py jobs` remakes them from `starter/scripts/` |
| `deliver/<id>/` | finished package: video, captions, SEO, upload records | **no** (`.gitignore`); back it up yourself, the upload records stop double uploads |
| `*.mp4`, `*.mov`, `*.webm`, `*.mkv`, `*.mp3`, `*.wav`, `*.m4a` … | every generated video and audio file, in any folder | **no** (`.gitignore`), except the studio's sound effects in `studio/public/sfx/` |
| `tutorial/` | the tutorial video's script (the `.mp4` it makes is not in git) | yes |
| `work/` | renders and scratch | no |
| `~/.config/shorts-factory/` | every key and sign-in: ElevenLabs, Facebook, Google OAuth client and tokens | never: it is outside this folder |

---

## 7. Upload

### YouTube Shorts

```sh
python3 youtube_upload.py list                                  # finished videos and their YouTube state
python3 youtube_upload.py upload 41 --dry-run                   # show what would be sent
python3 youtube_upload.py upload 41 --privacy public            # publish one
python3 youtube_upload.py upload --all --privacy public         # publish every remaining one
python3 youtube_upload.py upload 41 --publish-at "2026-12-22 18:00"
python3 youtube_upload.py upload --all --start "2026-12-22 18:00" --every 24
python3 youtube_upload.py schedule 41 --start "2026-12-22 18:00"
python3 youtube_upload.py schedule --all --start "2026-12-22 18:00" --every 24
python3 youtube_upload.py update 41                             # push changed title / description / tags
python3 youtube_upload.py captions 41                           # add the Bangla subtitle track
python3 youtube_upload.py link 41 VIDEO_ID                      # video is on YouTube but the run stopped before saving it
python3 youtube_upload.py forget 41                             # after deleting a failed upload in Studio
```

**No duplicates, one video a day.** Before any upload the uploader reads your whole channel:
- A job whose title is already on the channel is **not uploaded again**; its record is linked to the existing video instead.
- `--start` gives each video its own day: days that already have a public or scheduled video are skipped, so two Shorts never share a day (they split each other's views). Use `--same-day` only if you really want two in one day.
- `schedule` (moving release times) skips busy days the same way.
- If you delete a video in YouTube Studio, `upload` tells you which job lost its video; run `forget NN` for it, then upload again.

### Facebook Reels

`facebook_upload.py` uses the verified MP4s, titles, Bangla captions, and hashtags in `deliver/`. It targets your [কৌতূহলের ঝলক Facebook Page](https://www.facebook.com/profile.php?id=61597389759989). Set `FACEBOOK_PAGE_ID` when using a different Page.

#### Connect Facebook

Log in once as shown in [section 2.6](#26-facebook-reels-and-page-insights) (`python3 factory.py keys set facebook`). Without a saved token the uploader asks for it at a hidden prompt.

#### Publish immediately

Publish job 01 as a public Reel.

```sh
python3 facebook_upload.py upload 01 --publish
```

Publish all remaining verified Reels publicly.

```sh
python3 facebook_upload.py upload --all --publish
```

#### Schedule new releases

Upload job 01 and schedule it for 22 December at 6 PM local time.

```sh
python3 facebook_upload.py upload 01 --publish-at "2026-12-22 18:00"
```

Upload and schedule up to 20 Reels, one every 24 hours starting 22 December at 6 PM local time.

```sh
python3 facebook_upload.py upload --all --start "2026-12-22 18:00" --every 24 --limit 20
```

#### Move release times

Set 22 December at 6 PM as the release time for job 01 if it already has a Facebook upload record.

```sh
python3 facebook_upload.py schedule 01 --start "2026-12-22 18:00"
```

Move the release times of up to 20 eligible Facebook uploads, one every 24 hours starting 22 December at 6 PM.

```sh
python3 facebook_upload.py schedule --all --start "2026-12-22 18:00" --every 24 --limit 20
```

Dates in this guide are examples: always write your own time as `"YYYY-MM-DD HH:MM"` in your computer's time zone. This works the same on macOS and Windows. Facebook’s scheduling window runs from more than 10 minutes to 29 days ahead. Editing an existing release requires a Page post ID from Meta. Use Meta Business Suite for drafts that only have a video ID. [Meta Reels scheduling](https://developers.facebook.com/documentation/video-api/guides/reels-publishing) · [Page post updates](https://developers.facebook.com/docs/graph-api/reference/page-post/)

#### Check Facebook uploads

List verified exports and their upload records.

```sh
python3 facebook_upload.py list
```

Check Meta’s processing and publishing status for an uploaded Reel.

```sh
python3 facebook_upload.py status 01
```

Facebook upload records are stored in `deliver/<id>/facebook.json`. Run the same command to resume an interrupted upload. The uploader discloses the factory’s AI-generated content and creates a temporary Facebook-compatible upload copy when needed. [Meta Reels upload specifications](https://developers.facebook.com/documentation/video-api/guides/reels-publishing)


---

## 8. Cheat sheet: first to last

Once, on macOS:

```sh
brew install python@3.12 ffmpeg node@22 deno git git-lfs
python3.12 -m venv .venv && .venv/bin/pip install -r requirements.txt
cd studio && npm ci && cd ..
```

Once, on Windows (PowerShell; then open a new window):

```powershell
winget install Python.Python.3.12 Gyan.FFmpeg DenoLand.Deno Git.Git CoreyButler.NVMforWindows
nvm install 22; nvm use 22
py -3.12 -m venv .venv; .venv\Scripts\pip install -r requirements.txt
cd studio; npm ci; cd ..
```

Once, both (Windows: `python` instead of `python3`):

```sh
claude auth login                                   # or: codex login / agy  (section 2)
python3 factory.py keys set elevenlabs              # hidden prompt
python3 youtube_upload.py login                     # after saving client_secret.json (section 2.5)
python3 factory.py analytics login
python3 factory.py keys set facebook                # hidden prompt
```

Every time: one command

```sh
python3 factory.py auto "<any video or channel link>" --count 3 --review --upload youtube,facebook --privacy public
```

Or step by step

```sh
python3 factory.py research "<link>"
python3 factory.py analytics
python3 factory.py ideas --count 3
python3 factory.py adopt research/<rid>/ideas-1
python3 factory.py voice --all
python3 factory.py run --all
python3 youtube_upload.py upload --all --start "2026-12-22 18:00" --every 24
python3 facebook_upload.py upload --all --start "2026-12-22 18:00" --every 24
python3 factory.py analytics          # a week later: see what worked, then repeat
```

## Troubleshooting

- **`yt-dlp could not read` / `The page needs to be reloaded`**: update yt-dlp (`.venv/bin/pip install -U "yt-dlp[default]"`), make sure `deno` is installed, and use Python 3.10 or newer.
- **No view counts on TikTok, Facebook or Instagram**: research reads the videos one by one (up to 40). If a profile cannot be listed at all, the linked video is the only reference.
- **`analytics: youtube not read`**: enable the YouTube Analytics API, then run `python3 factory.py analytics login` again.
- **`analytics: facebook not read`**: the Page token needs `read_insights` and `pages_read_engagement`.
- **Render hangs at "setting up the headless browser"**: you are on Node 26 or newer. Switch to Node 22 (macOS: `export PATH="/opt/homebrew/opt/node@22/bin:$PATH"`; Windows: `nvm use 22`), then run the same command again.
- **Windows: `python` opens the Microsoft Store**: turn off the `python.exe` "App execution alias" in Settings → Apps → Advanced app settings, or use `py` instead of `python`.
- **Windows: `running scripts is disabled on this system`**: run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.
- **Windows: Bangla shows as `?` or boxes in PowerShell**: the files are fine; that is only the console font. Use Windows Terminal, which shows Bangla.
- **Job numbers**: jobs are numbered 01-99. `adopt` stops before passing 99.
- **git-lfs errors** (`git-lfs: command not found`): macOS `brew install git-lfs && git lfs install`; Windows: git-lfs comes with Git for Windows, run `git lfs install`. Videos are no longer tracked in git, but other large studio files still use LFS.
