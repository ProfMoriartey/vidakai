# Prompt: record a client project's preview video and screenshots

The same job as `template-video-prompt.md`, for the client projects on the Work pages. The difference: these
sites are live, so the recording points at the live address and nothing is built locally.

Paste everything below the line into a new local session (any folder). Set `PROJECT` and `SITE` first:

| PROJECT    | SITE |
|------------|------|
| winbrella  | https://winbrellafabrics.com |
| menupedia  | https://menu-pedia.com |
| hangflow   | https://www.hangflow.org/en |
| tuzemen    | https://www.tuzemengroup.com/en |
| hayat-goz  | https://hayat-goz.vercel.app/en |
| hastory    | https://hastory.vercel.app |
| detour     | https://detour-vidakai.vercel.app |

---

PROJECT = winbrella
SITE = https://winbrellafabrics.com

Record short preview videos and fresh screenshots of this live website, to be shown on the Vidakai Studio
portfolio. Put every script and output in `~/vidakai-videos/work/${PROJECT}/`.

## Rules for a live, real business site

- Public pages only. Never sign in, never submit a form, never add anything to a real cart or send a
  real enquiry, sample request or booking. Hovering, opening menus, switching language, filtering and
  opening product or detail pages is fine.
- Nothing personal on screen: no real customer names, emails, phone numbers or faces of private people.
  If a page shows any, skip that page. (For `hastory`, avoid every screen that shows a person's name.)
- Dismiss cookie banners and chat bubbles before recording (click "Accept"/close, or hide them with CSS),
  so they are not in the video.

## 1. Look at the site first

Open SITE, find the 3–4 most impressive things (the hero, a catalogue or menu, a detail page, a language
switch, any animation). The video has to show those off.

## 2. Record with Playwright in a real, GPU-accelerated window

Exactly as for the templates:
- Chromium **headed** (`headless: false`), args `--ignore-gpu-blocklist --enable-gpu-rasterization
  --enable-zero-copy --mute-audio --hide-scrollbars`. Check the WebGL renderer is the real GPU.
- Capture with the DevTools Protocol `Page.startScreencast` (jpeg, quality 92, every frame, ack each one),
  then build the video with ffmpeg from the frame timestamps at a constant 30 fps. Not Playwright's
  `recordVideo`.
- Two recordings: **phone** 390×844, deviceScaleFactor 2, `isMobile`, `hasTouch` (taps and touch
  scrolling only); **desktop** 1440×900, deviceScaleFactor 1.
- Scene: wait for the page to finish loading (no blank or half-loaded frames), hold the hero ~1.5 s,
  then smooth eased scrolling (never jumps) and the interactions from step 1. Raw recording 25–40 s.

## 3. Export the clips

Best continuous 8–12 s of each recording, looping (0.4 s crossfade from the end into the start), no audio:

- `${PROJECT}-desktop.mp4` and `${PROJECT}-phone.mp4`: H.264, yuv420p, high profile, `-movflags +faststart`
- `${PROJECT}-desktop.webm` and `${PROJECT}-phone.webm`: VP9, `-b:v 0`
- Desktop 1440×900, phone 780×1688. Each file under 2.5 MB (raise the CRF until it fits).

## 4. Screenshots (the "photos")

For the case-study gallery, still screenshots of the same viewports, after the page has settled:

- `desktop-1.jpg`, `desktop-2.jpg`, `desktop-3.jpg`: 1440×900, three different pages or states, hero first
- `phone-1.jpg`, `phone-2.jpg`, `phone-3.jpg`: 780×1688, the same three moments on the phone
- JPEG quality ~85, each under 400 KB. Same privacy rules as the video.

## 5. Check and report

Pull 6 frames from each video and look at every screenshot: no blank frames, no banners, no personal
data, text sharp. Leave in the folder only the 4 videos, the 6 screenshots and the script. Report the
file names, sizes, durations and what each clip shows.
