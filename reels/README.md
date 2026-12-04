# Cohort Zero — Video Studio

Branded vertical videos (1080×1920, Instagram Reels / TikTok / Shorts), made with
[Remotion](https://www.remotion.dev) and rendered for free by GitHub Actions.
Finished videos land in the **`out/`** folder at the root of the repo.

## How it works

```
voice-over (mp3/m4a/wav)  ─┐
                           ├─►  GitHub Actions  ─►  Whisper writes captions  ─►  Remotion renders  ─►  out/<job>.mp4
job file (reels/jobs/*.json)┘
```

1. A voice-over goes in `reels/public/voiceovers/`.
2. A job file in `reels/jobs/` says which template to use, with which audio and text.
3. Pushing the job file starts the **Render videos** workflow automatically.
4. A few minutes later, `out/<job>.mp4` and `out/<job>-cover.png` are committed to the repo.

## From your phone

**Easiest:** send the voice-over to Claude in chat and say what you want (title, label,
photo). Claude adds the audio and job file and pushes, and GitHub renders the video.

**Then, to get the video:**
open the repo on GitHub → `out/` folder → tap the `.mp4` → **View raw** / download.
(Or: **Actions** tab → latest *Render videos* run → **Artifacts** → download the zip.)

**Without Claude:** on github.com, *Add file → Upload files* into
`reels/public/voiceovers/`, then create `reels/jobs/<name>.json` from the template below
and commit. The render starts by itself.

**Re-render** anything: **Actions** tab → *Render videos* → **Run workflow** → type the
job name (or `all`).

## Templates

### `SessionPromo`: cinematic session promo cut to a voice-over

The main template for session reels (example: `jobs/saad-siddique-session-reel.json`).
A list of **beats** cuts to a new scene at each moment of the voice-over; every animation
lands on the exact word (times come from `public/captions/<voice-over>.json`).
Native-style captions with the spoken word on a red box, handheld camera, punch-in cuts,
film grain, light leaks and subtle sound effects. The audio is normalised to -14 LUFS.

Scene types: `hook` (face and moving type), `calendar`, `live`, `title` (spoken word by
word), `tease` (blurred photo), `reveal`, `creds` (chips), `list`, `checklist` (with
stamp), `contrast` (struck-through → real), `date` (slamming date rows), `questions`,
`cta` (button tap and arrow), `tag` (a comment typing itself; loops back to the start).

### `VoiceoverReel`: voice-over with animated captions

The voice is transcribed by Whisper and shown as big captions, with the word being
spoken highlighted in red. Branded header, progress bar and a "Follow @cohort_zero"
end card.

```json
{
  "composition": "VoiceoverReel",
  "language": "en",
  "coverFrame": 30,
  "props": {
    "audio": "voiceovers/my-voiceover.mp3",
    "eyebrow": "Founder tip",
    "title": "Zero to one.",
    "photo": "speakers/hassan-khan.jpg",
    "endCard": true
  }
}
```

| Field | Meaning |
|---|---|
| `audio` | File in `reels/public/voiceovers/` (mp3, m4a, wav) |
| `eyebrow` | Small label top-right (optional) |
| `title` | Serif headline at the top (optional; a final `.` is drawn in red) |
| `photo` | Circular photo from `reels/public/` (optional) |
| `endCard` | `true` adds the branded end card |
| `wordsWindowMs` | How long words stay grouped on screen; lower = fewer words at a time (default 1200) |
| `language` | Voice language for Whisper: `en`, `ur`, … or `auto` |

**Fixing a wrong caption word:** after the first render, the captions are saved in
`reels/public/captions/<job>.json`. Edit the word there and re-run the job; it won't
transcribe again. To transcribe from scratch, delete that file or add
`"retranscribe": true` to the job.

### `SessionAnnouncement`: animated session poster

Speaker photo(s), session tag, title, hook, date and call to action. Props:
`eyebrow`, `tag`, `title`, `hook`, `speakers` (list of `{name, role, photo}`, 1 or 2),
`date`, `details`, `cta`. 12 seconds, no audio.

### `BrandIntro`: 15-second brand reel

Logo reveal → "You just need the drive." → stats → "From zero to one." Every text can
be overridden with `lines`, `punchline`, `stats`, `closingHeadline`, `closingText`.

## Assets

- `public/speakers/`: speaker photos (from the company profile)
- `public/fonts/`: Inter and Instrument Serif (SIL Open Font License), bundled so renders never depend on the network
- `public/voiceovers/`: voice-overs
- `public/captions/`: generated captions (editable)

## On a computer

```bash
cd reels
npm install
npm run studio               # live preview and editing in the browser
npm run render -- <job>      # render one job into ../out/
```

Remotion is free for individuals, non-profits and companies of up to 3 people; larger
for-profit companies need a [company licence](https://www.remotion.pro/license).
