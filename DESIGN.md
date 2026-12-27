---
name: Vidakai Studio
description: Your website, built, hosted and looked after.
colors:
  ground: "#b8b4ae"
  ground-deep: "#aaa59e"
  ink: "#6e1f13"
  light: "#efede9"
  light-2: "#c9c6c1"
  accent: "#2d6e7e"
typography:
  display:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "3.375rem (54px at 1440)"
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    textTransform: uppercase
  small-serif:
    fontFamily: "Instrument Serif"
    fontSize: "0.75–1.125rem"
  ui:
    fontFamily: "Geist, Helvetica Neue, sans-serif"
    fontSize: "0.75–0.875rem"
  label:
    fontFamily: "Geist Mono, ui-monospace"
    fontSize: "0.6875rem"
    textTransform: uppercase
motion:
  ease-out: "cubic-bezier(.2,.75,.15,1)"
  ease-snap: "cubic-bezier(1,0,0,1)"
  ease-glide: "cubic-bezier(.6,0,.2,1)"
  ease-io: "cubic-bezier(.76,0,.24,1)"
---

# Design System: Vidakai Studio

> Source of truth for values: `src/styles/globals.css` (`@theme`). The full motion spec, with timings for every effect, is `docs/redesign-spec.md`. This file says how to use them.

## Overview

A quiet, editorial page that moves. Warm grey paper, rust ink, huge capitals in a condensed serif next to tiny mono labels, and almost nothing in between. The site changes colour as you scroll (grey, then ink for the work, then grey, then petrol for the footer), and every picture and line of text arrives rather than simply appearing: pictures in 3px grain, text rising through a mask, rules drawing themselves.

The work is the only rich imagery: real screenshots of shipped sites. There are no stock photos and no illustrations.

## Colors

| Token | Use |
|---|---|
| `ground` | Default page background |
| `ink` | All text on ground; full background of the Work section and the contact card; the intro screen |
| `light` | Text on ink, on the hero and on the footer |
| `accent` (petrol) | Footer background; keys in the `studio.yml` block; the dashed frame round cursor previews |
| `ground-deep` | Empty picture frames, gallery stage |

Rules: text is ink on ground and light on ink or accent, nothing else. No black text, no pure white surfaces. Colour changes happen on whole sections (`data-tone="ink"` on a `<section>`), never on small elements.

## Typography

- **Display:** Instrument Serif, uppercase, 54px at 1440. Statements, the hero title, section titles, big numbers.
- **Small words inside statements** (`.tiny`): the same serif at 18px (24px in Arabic, in Aref Ruqaa like the big words), sitting in the gaps between the big words ("for", "on", "and"). This contrast is the signature of the page; keep it.
- **Small serif** (`.small`): lead paragraphs, project names, step descriptions.
- **UI:** Geist at 12–14px for nav, body copy and tags.
- **Labels** (`.mono`): Geist Mono, uppercase, 11px. Numbering, section labels, buttons, meta.

## Layout

- Desktop is drawn on a 1440px canvas and scales: from 1024px up, `1rem = 100vw / 90` (16px at 1440). Write every desktop size in rem.
- Outer gutter is 6px on desktop, 16px on phones. Columns are placed freely; the main left column is 36rem wide on the home page.
- Phones (below 1024px) get their own simpler layout: stacked sections, labels in a grid under the hero title, no cursor effects, no sphere lean.

## Motion

All helpers live in `src/lib/motion.ts` and `src/components/motion/`. Every effect checks `prefers-reduced-motion` and shows its end state instead.

| Effect | Where | Helper |
|---|---|---|
| Pixel grain reveal | Every picture (`PixelImage`), hero slide changes (diagonal), intro | `pixelDissolve` |
| Text rising through a mask | Headings, statements, paragraphs | `Rise`, `RiseLines` |
| Section colour change at mid-screen | `data-tone` sections | `SiteEffects` |
| Letter shuffle on hover | Every short text link (opt out with `data-no-scramble`) | `scramble` |
| Decode / flicker | Hero labels, sphere labels, footer labels | `decode`, `flicker` |
| Rules drawing in | Any element with `.rule-draw` | `SiteEffects` |
| Page leave fade (0.4s) | Every internal link | `SiteEffects` |
| Smooth scroll | Whole site (Lenis, lerp 0.09) | `SiteEffects` |

Durations: hover 0.3s, panel 0.6s, text rise 1s, pixel reveal 0.85s (hero 1.1s), colour change 0.9s.

## Components

- **Header:** fixed, transparent; light over the hero, page colour elsewhere. Comes down in cascade on every page. On hover the logo's two outer pieces move against its main stroke.
- **Logo:** the VK mark (`Logo.tsx`), always one flat colour: ink on ground, light on ink, petrol or the hero. The same paths are in `public/icon.svg` and the share image. Don't redraw, outline or mirror it, also on Arabic pages.
- **Walking dots:** four dots, one per process step, walking without stopping (`WalkingDots.tsx`). They stand for work that keeps running: the Services section, and the start of the intro. They are not the logo.
- **Contact card:** opens from any `data-contact` element or `#contact` link. Page blurs and darkens; card slides in from the right.
- **Footer:** the page lifts off it like a curtain; four dashed circles (the process steps) grow in.
- **Buttons:** `.btn-ink` (filled), `.btn-line` (outline), `.btn-light` (on ink/accent). Small, square, mono uppercase.

## Do's and Don'ts

- Do keep statements in capitals with small linking words between them.
- Do let every new picture arrive through `PixelImage`.
- Don't add rounded corners, shadows or gradients.
- Don't add a third typeface or a new colour; change the tokens instead.
- Don't animate anything without a reduced-motion path.
