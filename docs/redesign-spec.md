# Vidakai Studio website: design and motion spec

Reference studied: madeinevolve.com (desktop at 1440×900 plus mobile), November 2026.
This document describes **behaviour and parameters** only. All code, media, fonts, copy, case studies and the logo will be our own.

---

## 1. How the reference is built

- **No framework.** Static HTML pages with plain CSS and vanilla JS, served by nginx. Each page is a real HTML file.
- **Smooth scroll:** Lenis (open source, MIT). Settings: `lerp 0.09`, `wheelMultiplier 1`, `touchMultiplier 1.4`, stopped while a side panel is open, and turned off under `prefers-reduced-motion`.
- **Fixed 1440px "stage".** The desktop layout is drawn for 1440×800 and scaled to the window: `zoom = min(windowWidth/1440, windowHeight/800)`. Every desktop screen therefore shows the same composition.
- **Two separate layouts.** Desktop (≥1024px) and mobile (<1023px) have their own CSS and JS. Crossing the breakpoint reloads the page.
- **Canvas for the pixel effects.** All the "3px grain" reveals are drawn on `<canvas>`. Everything else uses CSS transitions plus `IntersectionObserver`.
- **Reduced motion is respected everywhere.** Every effect checks `prefers-reduced-motion` and skips straight to its end state.

**Our build:** the same approach (static pages, Lenis, vanilla JS, canvas), possibly with Vite for bundling. GSAP is optional and not needed for any of these effects.

---

## 2. Design tokens

### Color roles
The reference uses three colors plus a light tone. The site's personality comes from whole sections switching between them as you scroll. **Vidakai picks its own hues for these roles.**

| Role | Reference value | Used for |
|---|---|---|
| `--ground` | `#b6b6b6` (warm mid-grey) | Default page background |
| `--ink` | `#81171c` (deep bordeaux) | All text on grey; the full background of the Work section; intro screen; buttons |
| `--accent` | `#2e9d98` (teal) | Footer background, terminal highlights, the dotted frame on hover previews |
| `--light` | `#ececec` / `#bebebe` | Text on dark (hero, bordeaux sections) |
| overlay | `rgba(0,0,0,.5)` | Wash over the hero video |

Rule: text is always `--ink` on `--ground`, and `--light` on `--ink` or the video. There is no black text anywhere.

### Typography
| Use | Reference style | Size / tracking (at 1440) |
|---|---|---|
| Display (hero title, big statements, section titles) | High-contrast serif, ALL CAPS (Lusitana) | 54px, line-height 0.98, tracking −0.04em |
| Small serif (intro paragraph, case tags, tiny connector words inside statements) | Same serif | 12px, line-height 0.98–1.33, tracking −0.04em |
| UI / nav / footer | Helvetica Neue | 12px, tracking −0.44px |
| Labels, "code" blocks | Monospace (DM Mono, Roboto Mono), uppercase for labels | 10–11px |

The look relies on the **huge size contrast**: 54px caps next to 12px text, with almost nothing in between.
Signature move: inside a big statement, connector words (*that*, *of*, *the*, *who*, *just*) are set at 12px in the gaps between the big words.

Lusitana, DM Mono and Roboto Mono are free Google Fonts (OFL licence), so we could use them. Picking our own pairing in the same spirit (high-contrast serif, neo-grotesk, mono) will look more like Vidakai.

### Motion tokens
| Name | Curve | Used for |
|---|---|---|
| `--e-out` | `cubic-bezier(.2,.75,.15,1)` | Default: text rising, things arriving |
| `--e-snap` | `cubic-bezier(1,0,0,1)` | Snappy: hovers, plates, header pieces, pixel reveals |
| `--e-glide` | `cubic-bezier(.6,0,.2,1)` | Background color changes (0.9s) |
| `--e-io` | `cubic-bezier(.76,0,.24,1)` | Menu and panel slides |

Typical durations: hover 0.3s · panel 0.6s · text rise 1.0s · pixel reveal 0.8–0.9s · background change 0.9s · page fade-out 0.4s.

---

## 3. Homepage, section by section

(Scroll positions at 1440×900; total page about 6,600px.)

| # | Section | Background | What happens |
|---|---|---|---|
| 0 | **Intro** (first visit) | `--ink` | Scattered dots gather into the logo dots, the wordmark types in, then everything dissolves |
| 1 | **Hero** (100vh) | Video + 50% black wash | Big 2-line title centred. About 6 small mono labels (one per service) scattered around the screen, each with a tiny dot. "Episode" card bottom-right. Videos change every few seconds through a pixel dissolve |
| 2 | **Intro and clients list** | `--ground` | 3-line intro paragraph and button top-left. A 4-column table of clients (name, result, sector). Hovering a row highlights it and dims the others |
| 3 | **Statement** | `--ground` | 4-line caps statement with small connector words; rises line by line |
| 4 | **Manifesto and sphere** | `--ground` | Left: a YAML-style "brand manifest" that types itself out like a terminal. Centre: a 3D wire sphere (3 rings, labels on markers). Right: 3 short numbered paragraphs (I, II, III) |
| 5 | **Selected work** | **switches to `--ink`** | Big title, then a case-study grid (3 across, then 2 large). Photos arrive in pixel grain. On hover a live site preview follows the cursor |
| 6 | **Interviews / series** | **back to `--ground`** | Caps statement, then 4 portrait frames with parallax inside them. A "Watch now" plate follows the cursor |
| 7 | **Footer** | `--accent` | Curtain reveal: the page lifts off the footer. 5 dashed circles grow in. Columns: brand/newsletter, index, company, follow, legal |

---

## 4. Effects catalogue

Each effect lists its trigger, behaviour and parameters. Effects marked ★ are the signature ones.

### ★ 4.1 Pixel-grain reveal (the core effect)
Used for the intro dissolve, hero slide changes, case photos and inner-page images.
- A canvas over the target is filled with **3×3px cells** of a cover color (the section's background, or `--ink`).
- Cells are removed in a random order over **800–900ms**, eased so it starts slow, rushes, then settles.
- **Hero slides** use a variant with a front: cells are ordered by position along the diagonal from bottom-left to top-right, plus noise (grain band width 0.42), so the new video arrives as a soft, breathing diagonal wave.
- **Case cards:** pure random grain, with cards in a row staggered 140ms apart. The cover color follows the section background while it changes.
- Build: one small reusable `pixelReveal(el, {duration, delay, mode:'random'|'diagonal', color})`. Rendering it at low resolution and scaling it up with `imageSmoothingEnabled=false` keeps it fast.

### ★ 4.2 Background changes on scroll
- `body` background and text color move with a `0.9s --e-glide` transition between states:
  grey (default) → **bordeaux** while the Work section crosses the middle of the screen → grey again for the interviews.
- Trigger: `IntersectionObserver` with `rootMargin: '-45% 0px -45% 0px'`. The state flips exactly when a section crosses the centre line of the viewport.
- The header changes text color to match. The sphere's line color also switches.

### ★ 4.3 Text rising through a mask
- Each line of a heading sits in a mask (`overflow:hidden` or `clip-path: inset(0 0 100% 0)` → `inset(0)`). The text slides up from `translateY(100%)`.
- **1000ms**, `--e-out`, about 85ms between lines (`(i+1)*85ms`). Runs once, when about 15% of the element is visible.
- Used on every statement, section title and block of body text on inner pages. Paragraphs are split into their rendered lines first, so each visual line rises on its own.

### ★ 4.4 Letter-scramble hover on links
- On hover (and keyboard focus) a link's letters are **shuffled among themselves**, so the word keeps its width, then settle left to right into the real word.
- **260ms total**, updating about every 45ms; the settled share grows as `progress^2.2`.
- Applies to every text link ≤48 chars except the main menu (which has its own similar version). Punctuation stays put. Line wrapping is blocked during the effect so nothing jumps.

### 4.5 Decode / typewriter labels
- Hero service labels type in left to right, with the last few letters still flickering through random glyphs before they settle.
- **Idle flicker:** when the pointer is still, now and then one label briefly scrambles and settles back.
- Hovering a service label triggers the same flicker, then opens a small "plate": a box growing from the label's dot (`--e-snap`, width 0.3s then height 0.22s with a 0.06s delay) with a two-line description.

### 4.6 Intro sequence (first visit only)
1. Screen is solid `--ink`. Scattered pixels drift in (~0–1.2s).
2. They form the logo dots and wordmark; the tagline types (~1.2–2.5s).
3. The logo collapses back into dots, which land on the hero label positions (~2.5–3.5s).
4. Labels decode, the title rises, and the red dissolves in loose 3px grain onto the video (~3.5–4.5s).
5. The header drops in from above, one item at a time: logo first, then the links left to right, Contact last. The episode card rises.
- Later page loads skip it (flag kept in `sessionStorage`). The video shows its poster frame straight away and never holds the page up.

### 4.7 Header
- Transparent and fixed, with light text over the hero; it switches to `--ink` text once the hero has scrolled past (`scrollY ≥ heroHeight − 24`).
- **Page entrance:** it slides down from above the screen in a cascade (about 2.3s in total).
- **Logo hover:** the logo is 7 dots on an 8×3 grid. On hover they step one column to the right every 520ms in a loop, and reset on leave.
- **Language switch** EN / IT is top-right, next to "Contact Us".

### 4.8 Clients list hover
- Hovering a row keeps it at full strength and fades the other rows back.
- The highlighted row is worked out from the pointer position on every scroll frame, so the highlight follows correctly when the page scrolls under a still cursor.

### 4.9 Manifesto terminal and sphere
- YAML block types out like a terminal (once, when in view), with a blinking block cursor and `--accent`-coloured keys.
- Sphere: 3 great circles tumbling in 3D, drawn orthographically on canvas, with one marker riding each ring and a label beside it.
  It **leans towards the cursor**, can be **dragged to spin (with inertia)**, and the ring nearest the cursor gets thicker.
- Ring arcs draw themselves (stroke-dashoffset) when they come into view; labels decode as each ring passes.

### 4.10 Case grid hover preview
- Hovering a case card makes a small **live preview of the website** (a video or screenshot about 120px wide) follow the cursor.
- The preview is clipped by the card it is over, so at a border you see half of each project's preview. It has a sparse dotted `--accent` frame.
- The scroll part is handled by a CSS scroll-driven animation so the preview never lags or flickers.
- Info lines under each card (name, year/platform, list of services) slide in with the same stagger as the photo grain. Services not used on that project are shown faded.

### 4.11 Parallax portraits (interviews section)
- Frames stay still; the **picture inside each frame moves faster than the page**: `translateY = p × k × 100%`, where `p` runs from −1 to 1 as the frame crosses the screen and `k ≈ 0.1` (varies per column).
- Frames open from the bottom when they enter the screen.
- A "Watch now / Episode N" plate follows the pointer (eased) over a portrait. It reads "Coming soon" when there is no video yet.

### 4.12 Footer curtain
- The footer is underneath the page. As you scroll into it, its content moves **82% slower** than the page, so the page appears to lift off it.
- 5 dashed circles scale from 0.15 to 1 and fade in, out of order (centre first, then outwards), each 7% of scroll progress after the last.
- Footer lines fade in when they enter the screen, and fade out again if you scroll back up.

### 4.13 Thin rules draw in
- List dividers (services, cases, about) draw from the left when they come on screen, one after another, 38ms apart.

### 4.14 Contact panel
- "Contact Us" doesn't go to a page. The page **blurs and darkens**, a card slides in from the right (`--e-io`, 0.6s) and its content arrives in a cascade. Scrolling and videos pause underneath.
- Form fields: name, surname, company, email (all required), privacy checkbox (required), marketing opt-in (optional). A careers mode adds a position field and CV upload.

### 4.15 Page changes
- Internal link click → the page fades out over **0.4s** → the next page loads normally and runs its own entrance (header cascade, text rising, pictures in grain).
- Ctrl/Cmd-click, new-tab links, downloads and same-page anchors are left alone.

### 4.16 Cookie banner
- Small box bottom-left with Reject / Choose / Accept. Accept is filled `--ink`; the other two are outlined.
- Tracking defaults to denied (Consent Mode) until the visitor chooses. "Cookie preferences" in the footer reopens it.

---

## 5. Layout grid

- Desktop composition is 1440 wide with a tight **6px outer margin**. Columns are arranged freely rather than on a strict 12-column grid.
- Clients list: 4 columns at about x = 0 / 580 / 860 / 1180.
- Case grid: row 1 has 3 equal cards (~460px wide, 4:5 photos); row 2 has one large card (~940px) and one portrait card.
- Interviews: 4 equal portrait columns with a small gap.
- Lots of empty space: sections are about 800px tall regardless of how much content they hold.
- Mobile is a separate, simpler layout: a fixed preview in the middle of the screen instead of the cursor follower, no sphere drag, and a band-style header.

---

## 6. Sitemap for Vidakai (proposed)

| Page | Based on |
|---|---|
| Home | Section structure above |
| Services | Service list with drawn rules; each service opens its own section (labels left, text right) |
| Work (index) | Full case grid with filters by service |
| Work / case detail | Hero image in grain, results list, process sections, next-case link |
| About | Statement, team, "©EST year" detail, careers |
| Journal or series (optional) | Our version of the interview/episode format |
| Contact | Side panel (§4.14), available on every page |
| Legal | Privacy, cookies, terms |

---

## 7. Content needed from Vidakai

1. **Brand:** name lockup, logo (ideally something built from dots or a grid, so the hover animation in §4.7 still works), 3 brand colors for the roles in §2.
2. **Hero:** 3–6 short looping videos (5–8s each, 1920×1080, muted, AV1 + H.264), plus a poster image for each.
3. **Headline** (2 short lines, caps) and **4–6 service names** for the hero labels, each with a 2-sentence description.
4. **Intro paragraph** (about 40 words) and **one big statement** (about 25 words).
5. **Clients list:** name, one measurable result, sector (8–20 rows).
6. **Case studies** (at least 5): cover photo (4:5 and one wide), project name, year, platform, services used, a short screen recording of the live site for the hover preview, and the detail-page content.
7. **Manifesto** in YAML style (our values and method) and **3 short numbered points** (I, II, III).
8. Optional: a series/interviews section (portraits plus episode info), or replace it with team or journal.
9. **Footer:** address, legal company details, social links, newsletter endpoint.

---

## 8. Build order

1. Scaffold: static multi-page site, tokens as CSS variables, fonts, Lenis, 1440 stage scaling.
2. Shared motion library: `pixelReveal`, `textRise`, `scrambleLink`, `decodeText`, `drawRules`, section background observer, page fade.
3. Header, footer, contact panel, cookie banner.
4. Homepage sections 1 → 7 using placeholder content.
5. Inner pages: Services, Work index, case detail, About.
6. Mobile layout.
7. Pass for reduced motion, keyboard and focus, and performance (only the visible video decodes; preload images to avoid jank).
8. Swap in real Vidakai content.

## 9. Not carried over
Their code, video, photography, logo, fonts files, copy, case studies, client names and results, the "Behind the Line" series name and format branding, and their exact page compositions. We rebuild the techniques and choose our own content and arrangements.
