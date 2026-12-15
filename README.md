# shorts-factory starter

Copy one command block at a time into Terminal. Replace `01` or `10` with the job number you want.

```sh
cd /Users/74w51f/Downloads/shorts-factory-starter
```

## Facebook Reels

`facebook_upload.py` uses the verified MP4s, titles, Bangla captions, and hashtags in `deliver/`. It targets your [কৌতূহলের ঝলক Facebook Page](https://www.facebook.com/profile.php?id=61597389759989). Set `FACEBOOK_PAGE_ID` when using a different Page.

### Connect Facebook

Sign in with the Facebook account that manages **কৌতূহলের ঝলক** and open the token tool. [Open Graph API Explorer](https://developers.facebook.com/tools/explorer/)

1. Select your app in the **Meta App** dropdown. If you need a Meta app, create one with the **Manage everything on your Page** use case and enable the permissions in step 2 in that use case’s settings. [Create a Meta app](https://developers.facebook.com/apps/creation/)
2. In Graph API Explorer, add `pages_show_list`, `pages_read_engagement`, and `pages_manage_posts` under **Permissions**. Click **Generate Access Token** and grant access to **কৌতূহলের ঝলক** when Facebook asks which Pages to connect.
3. Leave the method set to **GET**, paste this into the Explorer’s query field, and click **Submit**.

   ```text
   me/accounts?fields=id,name,access_token
   ```

4. Copy the `access_token` from the result for **কৌতূহলের ঝলক**, Page ID `61597389759989`.

Run a publish or schedule command below in Terminal. When the uploader asks for your Facebook Page access token, paste the copied value and press Enter. The pasted token is hidden. For unattended commands, set `FACEBOOK_PAGE_ACCESS_TOKEN` in the environment.

### Publish immediately

Publish job 01 as a public Reel.

```sh
python3 facebook_upload.py upload 01 --publish
```

Publish all remaining verified Reels publicly.

```sh
python3 facebook_upload.py upload --all --publish
```

### Schedule new releases

Upload job 01 and schedule it for tomorrow at 6 PM local time.

```sh
python3 facebook_upload.py upload 01 --publish-at "$(date -v+1d '+%Y-%m-%d 18:00')"
```

Upload and schedule up to 20 Reels, one every 24 hours starting tomorrow at 6 PM local time.

```sh
python3 facebook_upload.py upload --all --start "$(date -v+1d '+%Y-%m-%d 18:00')" --every 24 --limit 20
```

### Move release times

Set tomorrow at 6 PM as the release time for job 01 if it already has a Facebook upload record.

```sh
python3 facebook_upload.py schedule 01 --start "$(date -v+1d '+%Y-%m-%d 18:00')"
```

Move the release times of up to 20 eligible Facebook uploads, one every 24 hours starting tomorrow at 6 PM.

```sh
python3 facebook_upload.py schedule --all --start "$(date -v+1d '+%Y-%m-%d 18:00')" --every 24 --limit 20
```

To pick a different time, replace the date expression with a quoted local timestamp such as `"2026-12-17 20:00"`. Facebook’s scheduling window runs from more than 10 minutes to 29 days ahead. Editing an existing release requires a Page post ID from Meta. Use Meta Business Suite for drafts that only have a video ID. [Meta Reels scheduling](https://developers.facebook.com/documentation/video-api/guides/reels-publishing) · [Page post updates](https://developers.facebook.com/docs/graph-api/reference/page-post/)

### Check Facebook uploads

List verified exports and their upload records.

```sh
python3 facebook_upload.py list
```

Check Meta’s processing and publishing status for an uploaded Reel.

```sh
python3 facebook_upload.py status 01
```

Facebook upload records are stored in `deliver/<id>/facebook.json`. Run the same command to resume an interrupted upload. The uploader discloses the factory’s AI-generated content and creates a temporary Facebook-compatible upload copy when needed. [Meta Reels upload specifications](https://developers.facebook.com/documentation/video-api/guides/reels-publishing)

## Generate videos

Set up jobs from the scripts and pair the voiceovers in `inbox/`.

```sh
python3 factory.py jobs
```

List jobs and their current stages.

```sh
python3 factory.py status
```

Generate a single job. The terminal asks you to choose an agent.

```sh
python3 factory.py run 10
```

Generate the remaining jobs with one agent for the batch. Full runs skip jobs with a master MP4 in `deliver/`.

```sh
python3 factory.py run --all
```

Choose ChatGPT directly for a batch.

```sh
python3 factory.py run --all --provider chatgpt
```

The provider options are `claude`, `chatgpt`, and `antigravity`. Add `--model` to use a model your account supports, or set `headless.models` in `config.json`. In scripts, `--headless` selects Claude unless a provider is specified.

Sign in to the agent you plan to use.

- **Claude Code** runs with the `opus` alias. [Claude Code models](https://code.claude.com/docs/en/model-config)

```sh
claude auth login
```

- **ChatGPT via Codex** defaults to GPT-6.3 Astra. [Codex models](https://learn.chatgpt.com/docs/models)

```sh
codex login
```

- **Google Antigravity** chooses the newest Gemini generation available to your account. [Antigravity CLI setup](https://antigravity.google/docs/getting-started/) · [Antigravity models](https://antigravity.google/docs/models/)

```sh
agy login
```

Run through planning to see the work an agent stage requires.

```sh
python3 factory.py run 10 --until plan
```

Rebuild a video you’ve already exported.

```sh
python3 factory.py redo 01 --from render
```

List the voices in your configured ElevenLabs account.

```sh
python3 factory.py voice --voices
```

Generate a missing voiceover with your configured ElevenLabs voice. Voice generation uses ElevenLabs credits.

```sh
python3 factory.py voice 10
```

Generate all missing voiceovers.

```sh
python3 factory.py voice --all
```

## YouTube Shorts

For first-time sign-in, enable YouTube Data API v3 for your Google project and place its desktop OAuth client JSON at `~/.config/shorts-factory/client_secret.json`.

```sh
python3 youtube_upload.py login
```

List verified exports and their YouTube upload records.

```sh
python3 youtube_upload.py list
```

Publish one remaining Short publicly.

```sh
python3 youtube_upload.py upload 01 --privacy public
```

Publish all remaining Shorts publicly.

```sh
python3 youtube_upload.py upload --all --privacy public
```

Upload one Short for a scheduled public release tomorrow at 6 PM.

```sh
python3 youtube_upload.py upload 01 --publish-at "$(date -v+1d '+%Y-%m-%d 18:00')"
```

Upload the remaining Shorts and release one every 24 hours starting tomorrow at 6 PM.

```sh
python3 youtube_upload.py upload --all --start "$(date -v+1d '+%Y-%m-%d 18:00')" --every 24
```

Set or move the release time of an uploaded Short that hasn’t gone public.

```sh
python3 youtube_upload.py schedule 01 --start "$(date -v+1d '+%Y-%m-%d 18:00')"
```

Set daily release times for a batch of uploaded Shorts. Use this when every recorded YouTube upload is eligible for scheduling.

```sh
python3 youtube_upload.py schedule --all --start "$(date -v+1d '+%Y-%m-%d 18:00')" --every 24
```

Send updated title, description, and tags to YouTube.

```sh
python3 youtube_upload.py update 01
```

Add the supplied Bangla subtitle track when the caption upload still needs to be completed.

```sh
python3 youtube_upload.py captions 01
```

Clear the local upload record after you’ve removed a failed upload in YouTube Studio. This lets you submit that job again.

```sh
python3 youtube_upload.py forget 01
```

## Starter kit

Everything the doc "Master prompt: Bangla Shorts automation tool" points to.
Unpack into an empty folder, put voiceovers in inbox/, open Claude Code there and paste the prompt.

starter/studio/       Remotion + Three.js studio, engine v3.1, as used for the Yamaguchi video.
                      No node_modules: run `npm ci` inside it (Claude Code does this in step 1).
                      Render scripts read REMOTION_BROWSER (optional browser path) and
                      REMOTION_GL (default: angle on a Mac, swangle elsewhere).
starter/ricks-clips/  ricks-clips house style: SKILL.md, references/, library/ (characters, environments)
starter/helpers/      blinks.py (flicker finder), fr.py (frame number -> rendered file)
starter/scripts/      40-shorts-scripts-bangla.md (script 1 = Yamaguchi)
inbox/                voiceovers exactly as ElevenLabs exported them: 01.mp3, 02.mp3 ...
