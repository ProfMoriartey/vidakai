# Prompt: record a template preview video

Paste everything below the line into a new local session, opened inside that template's folder
(a clone of `ProfMoriartey/template-XX`). Change `TEMPLATE = 01` to the template's number first.

---

TEMPLATE = 01

Record short preview videos of this website template so they can be shown as looping videos on the
Vidakai Studio site. This folder is the template's repository. Do not change, commit or push anything
in it: put every script and output outside it, in `~/vidakai-videos/template-${TEMPLATE}/`.

## 1. Run the site

1. Install and run the production build: `pnpm install`, `pnpm build`, `pnpm start -p 4100`
   (use npm if there's no pnpm lockfile). Open http://localhost:4100 to make sure it works.
2. Read the README to learn the page's main effects and interactions (intro, hero, hover effects,
   drag, scroll scenes). The video has to show those off.

## 2. Record with Playwright in a real, GPU-accelerated window

- Use Playwright with Chromium **headed** (`headless: false`) so the real GPU is used. Launch args:
  `--ignore-gpu-blocklist`, `--enable-gpu-rasterization`, `--enable-zero-copy`.
- Before recording, check the WebGL renderer on the page (`WEBGL_debug_renderer_info`). It must
  name the real GPU, not "SwiftShader" or "llvmpipe". If it's software, fix that first.
- `reducedMotion: "no-preference"`, no audio.
- Don't use Playwright's built-in `recordVideo`: its quality is too low. Capture frames with the
  Chrome DevTools Protocol instead: `Page.startScreencast` (format `jpeg`, quality 92, `everyNthFrame: 1`),
  save every frame with its timestamp, call `Page.screencastFrameAck` for each, then build the video with
  ffmpeg from those timestamps (concat demuxer with per-frame durations) at a constant 30 fps.
  If the frame rate comes out below ~25 fps, record each scene slowed down (slower scroll and pointer)
  and speed the clip back up with ffmpeg (`setpts`).

Make two recordings:

| Name    | Viewport | deviceScaleFactor | Touch/mobile |
|---------|----------|-------------------|--------------|
| phone   | 390×844  | 2                 | `isMobile: true, hasTouch: true` |
| desktop | 1440×900 | 1                 | no |

## 3. The scene (scripted, so it can be re-run)

Write the scene as one script (`record.mjs`) that does both recordings:

1. Load the page and wait for the intro or preloader to finish and the hero to settle (don't record
   a blank or loading screen).
2. Hold the hero for about 1.5 s. On desktop, move the pointer slowly across it if the hero reacts
   to the pointer.
3. Scroll through the page with smooth, eased, steady motion (wheel steps or `window.scrollTo` in small
   increments every frame). Never jump. Pause about 1 s on each strong section.
4. Act out the template's signature interactions from the README: hover the cards that react,
   drag what can be dragged, click what opens a panel (and close it again). On phone, use taps and
   touch-style scrolling only.
5. Raw recording about 25–40 s per viewport.

## 4. Edit and export

Pick the best continuous 8–12 s of each raw recording (the most motion and the clearest look at the
design; usually the hero plus the signature effect). Then for each of `phone` and `desktop` export:

- `template-${TEMPLATE}-<name>.mp4`: H.264, `yuv420p`, `-profile:v high`, `-crf 26` or so,
  `-movflags +faststart`, no audio track (`-an`)
- `template-${TEMPLATE}-<name>.webm`: VP9, `-crf 34 -b:v 0`, no audio
- `template-${TEMPLATE}-<name>.jpg`: poster image, the first frame of the clip, quality ~85

Rules:
- Phone output 780×1688, desktop 1440×900 (even dimensions, no black bars, no browser UI).
- Each video file under 2.5 MB. Lower the quality settings until it fits rather than cutting it shorter than 8 s.
- It should loop well: end on a calm frame, or add a 0.4 s crossfade from the end into the start.

## 5. Check and report

- Pull 6 frames from each final video and look at them: no blank frames, no half-loaded images,
  no stray cursor or dev overlays, text sharp.
- Leave in `~/vidakai-videos/template-${TEMPLATE}/` only the 6 final files plus `record.mjs`
  (delete raw frames).
- Report: file names, sizes, durations, and what the clip shows.
