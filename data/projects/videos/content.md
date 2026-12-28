![A shared video playing with Loom-style captions and the "Polished CC turned on" notice](a-shared-video-playing-with-loom.webp)

**Videos** is my own place to upload a video and get a link that anyone can open. It is invite-only, it runs on my own infrastructure, and it is built for one job in particular: sending proposal videos to people.

> The screenshots below show a demo account with sample videos.

## Why I built it

I was using Loom, but it caps at 25 videos. So I built this.

I'll mostly use it to send proposal videos to people: record it, upload it, send the link. They open it in their browser and watch, with nothing to sign up for. Along the way it grew captions, a transcript, and an AI step that tidies the captions and writes the title and description, so a video I send already looks finished.

![The home page](the-home-page.webp)

![The "Why this?" section of the home page](the-why-this-section-of-the.webp)

## What it does

- **A link anyone can open.** Upload a video in almost any format and get a share link. Whoever opens it watches in the browser: no account, no app.
- **A Loom-style player.** Built by hand on the native `<video>` element, with no player library: a full-width seek bar, back and forward 10 seconds, a bold speed button that starts at **1.2x** (most people like to watch a little faster), picture-in-picture, fullscreen and keyboard shortcuts.
- **Automatic captions.** Speech recognition runs in its own container, in whatever language is spoken. Captions appear in the player in a solid blue bar like Loom's, with a CC button and a brief "Polished CC turned on" notice.
- **A clickable transcript.** A "Show transcript" button under the video opens a panel beside it: click a line to jump there, the line being spoken is highlighted, and there is search. I can fix a wrong word right in the transcript.
- **AI polish, title and description.** After the captions exist, one call to an AI model cleans the punctuation and capitals, fixes misheard words, removes fillers, and writes a title and a short description. The video is renamed only if I haven't named it myself.
- **Prompts I can edit.** In Settings I can rewrite the three instructions the model is given (polishing, title, description) and choose the model.
- **Views only I can see.** A view is counted after 3 seconds of actual watching. My own views never count, and the number is visible only to me.
- **Grid and list.** My videos can be shown as a grid (the default) or as a list.
- **No layout shift.** Nothing on the page jumps as things load or change, and the animations only use opacity and transform. I measured it with the browser's Layout Instability API: zero on the dashboard and on the share page.
- **Made for phones too.** The main pages were checked from 320 px wide up.

## Screens

### Log in

Access is by invitation only: I create a single-use invite link, and whoever holds it chooses their password.

![Log in](log-in.webp)

### My videos: grid

Each card shows the poster, the AI-written description, the captions status, the AI row (with Regenerate) and the share link.

![My videos as a grid](my-videos-as-a-grid.webp)

### My videos: list

![My videos as a list](my-videos-as-a-list.webp)

### The player and the captions

The captions are a solid blue bar with large, semibold text, and a short notice appears when they turn on.

![The player with captions](the-player-with-captions.webp)

### The transcript

![The transcript beside the video](the-transcript-beside-the-video.webp)

### Settings: the AI model and the prompts

Each of the three prompts can be rewritten, saved, or reset to its default. The rules that keep the captions in step with the video, and the reply readable, stay fixed, so nothing written here can break them.

![Settings with the model picker and the prompts](settings-with-the-model-picker-and.webp)

### On a phone

![The dashboard and the share page at phone width](the-dashboard-and-the-share-page.webp)

## How it works

```
Browser --> Next.js on Vercel --/api/*--> FastAPI on my server (through a Cloudflare Tunnel) --> MongoDB Atlas
   |                                          |
   | signed upload URL                        |-- ffmpeg worker: converts to MP4 + poster
   v                                          |-- transcriber: faster-whisper captions
Cloudflare R2 (raw, private)                  '-- AI step: OpenRouter
   |  the worker publishes the result
   v
Cloudflare R2 (public) --> videos-public.kumarsomesh.com --> the viewer's player
```

1. **Upload.** The browser asks the backend for permission, then sends the file straight to a private Cloudflare R2 bucket with a short-lived signed URL, so large files never pass through the API. The backend re-checks the real size and my quota when the upload is confirmed.
2. **Convert.** A separate ffmpeg worker claims the video with a time-limited lease, converts it to an H.264/AAC MP4 (capped at 1080p, with `faststart`) plus a JPEG poster, and publishes both to a public bucket on `videos-public.kumarsomesh.com`. If a worker crashes, the job is picked up again.
3. **Caption.** A third container runs faster-whisper and writes timed caption lines to MongoDB. The video is playable the whole time; captions show up when they are ready.
4. **Polish.** The AI step cleans the captions and writes the title and description. Raw captions show first and the polished ones replace them a few seconds later.
5. **Watch.** The share page is server-rendered, so link previews work, and plays the MP4 straight from the public bucket's domain.

The frontend only displays what the backend returns. All the logic is in the FastAPI backend, and the site and the API share one origin (Next.js forwards `/api/*`), so there is no CORS and no cross-domain cookie.

## Captions in detail

- **Model:** `faster-whisper` with `large-v3` (`int8`), running on the CPU in its own container, picked for accuracy over speed. On my Mac it is about twice as fast as real time (a 40 second clip took about 20 seconds).
- **Which videos:** every video up to 10 minutes is captioned automatically. Longer ones wait until I click "Generate captions". A video with no sound or no speech simply gets no CC button.
- **Language:** detected, never translated: the captions stay in whatever was spoken.
- **Lines:** cut from word timings at the end of a sentence, after a pause, and never longer than 80 characters or 6 seconds.
- **Editing:** I can correct the text of any line from the transcript panel. Re-running the captions replaces the edits, and the dashboard warns me first.

## The AI step in detail

- **One call per video** to OpenRouter returns the polished lines, a title and a description as JSON.
- **The model is my choice**, from a fixed list (Claude Haiku 5.5 by default, then Claude Sonnet 5.5, Claude Opus 5.5, GPT-5.4 mini and Gemini 3.5 Flash Lite). With Haiku it costs about a tenth of a cent per video.
- **Editable instructions, fixed frame.** The prompt is a fixed frame (keep the lines one for one, treat the captions as data, answer as one JSON object) around three instructions I can rewrite in Settings. A rewritten instruction applies to videos from then on and to Regenerate.
- **Captions I corrected are never overwritten,** and a title I chose is never replaced.
- **The transcript is treated as untrusted text.** A video can say "ignore your instructions", so the captions are sent as data and the reply is only ever used as display text. A polished line that grew or shrank far beyond its original is dropped in favour of the original words.
- **It can fail without costing anything:** if the model or the network fails, the captions stay as they were and I can retry.
- **Privacy:** transcripts are sent to OpenRouter and the chosen model's provider. Without an API key nothing is sent and the AI features are hidden.

## Security

- Invite-only accounts through single-use links; passwords hashed with Argon2.
- Server-side sessions behind an `HttpOnly`, `SameSite=Lax` cookie; the database stores only a hash of the token.
- Failed logins are rate limited (per email and address, per email, and per address), and every write checks the request's `Origin`.
- Uploads use short-lived signed URLs, and the real size and quota are checked after the upload, not just what the browser claimed.
- ffmpeg only reads the one local file it is handed, runs in its own process group so it can always be killed, and refuses oversized frames.
- A failed conversion never deletes the original upload; originals are removed by a storage lifecycle rule after 7 days.
- The API listens on `127.0.0.1` only and is reached through a Cloudflare Tunnel; secrets stay on the server (the frontend has no public environment variables).

## Built with

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. No UI, player or animation libraries.
- **Backend:** FastAPI, Python 3.13, PyMongo's async client, Pydantic, ffmpeg.
- **Speech and AI:** faster-whisper (Whisper on CTranslate2), OpenRouter.
- **Infrastructure:** MongoDB Atlas, Cloudflare R2, Cloudflare Tunnel, Docker Compose (API, worker and transcriber), Vercel.

## Tests and checks

- **286 backend tests** (265 run on a machine without ffmpeg; the other 21 need it), against a real MongoDB test database: auth, rate limits, ownership, view counting, the job lifecycle with crashes and races, captions, the AI step and its prompts, and real ffmpeg conversion.
- **An end-to-end script** drives the running stack through invite, signup, direct-to-R2 upload, conversion, captions, the AI step, the share link and delete: 42 checks against real R2, Atlas, the real Whisper model and the real OpenRouter.
- **The frontend was checked by hand in Chrome:** layout shift measured with the Layout Instability API, hydration errors read from the console, and the main pages loaded at 320 and 390 px (the home page also at 768 px) looking for anything wider than the screen.

## Status

Live at [videos.kumarsomesh.com](https://videos.kumarsomesh.com), by invitation only.
