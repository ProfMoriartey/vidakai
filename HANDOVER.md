# Handover: Vidakai Studio redesign (editorial motion)

Last updated: 2026-11-30. Work is on the `redesign` branch, which also holds the spec (`docs/redesign-spec.md`). `main` still has the previous "Drawing Set" design, which is saved as the `template-08` repository.

## Status

The new design is built and passes `pnpm check`, `pnpm test` (4 of 4) and `pnpm build`. Every route is static. The home page ships 124 kB of first-load JavaScript.

Direction: warm grey and rust, huge serif capitals next to tiny mono labels, the page changing colour as you scroll, and every picture and line of text arriving through motion. The full effect list with timings is in `docs/redesign-spec.md`; how to use the tokens is in `DESIGN.md`.

## Home page, top to bottom

1. **Intro** (first visit of a session only): ink screen, four dots arrive, the name types itself, then the ink dissolves in pixel grain.
2. **Hero:** the five client sites (Winbrella, Menupedia, Hangflow, Tüzemen, Detour) as clips (or screenshots, for projects without `video: true` in `src/data/projects.ts`) under a dark wash, changing every 6.5s in a diagonal pixel wave (phone screenshots on phones). The four process steps sit around the title as labels; hovering one opens a plate with its duration and description. A "Now showing" card counts down to the next slide and links to that project; hovering it pauses the countdown.
3. **Projects list:** the intro line and every project (name, highlight, sector). The row under the pointer lights up and the others step back.
4. **About:** a statement and three short paragraphs.
5. **Process:** `studio.yml` types itself out; a 3D sphere of four rings (one per step) that leans towards the cursor and can be dragged; the steps in words.
6. **Selected work** (the page turns ink): Winbrella, Menupedia, Hangflow, Tüzemen and Detour, pictures in grain, a phone preview of each site following the cursor.
7. **Studio designs and what's included:** a statement, four phone screens with parallax, the ten studio designs (each row opens its live demo; the repositories are still named template-01 … template-10) and the included list, the two timelines.
8. **Footer** (petrol): curtain reveal, four circles, contact button, links.

The contact form now opens as a side card from the header's Contact button, the footer button, or any link to `#contact`.

## What changed in code

- **Removed:** the Drawing Set components (Hero with 3D exploded view, Sheet, Tilt, Navbar, Footer, Process, Templates, WorkCard, WorkGrid, About, Contact).
- **Added:**
  - `src/components/site/`: Header, Logo, Intro, ContactPanel, SiteFooter
  - `src/components/home/`: Hero, Clients, About, Statement, Process, Manifest, Sphere, Work, Phones, Offer
  - `src/components/work/CaseGrid.tsx`, shared by the home page and `/work`
  - `src/components/motion/`: SiteEffects, Rise, PixelImage, useInView
  - `src/lib/motion.ts`
- **Restyled:** `/work`, `/work/[id]` (now with a "Next project" link), the 404 page, ContactForm and ProjectGallery. Their logic is unchanged.
- **Fonts:** Instrument Serif, Geist and Geist Mono (next/font), replacing Archivo and Readex Pro.
- **Package added:** `lenis` (smooth scroll). The previous redesign removed it for speed; it's back because the motion depends on it.
- **Data:** each project has a new `highlight` field (a few words for the home page list).
- **Brand rule:** in `PRODUCT.md`, the "dark only" rule is replaced by the new look.

## Languages (English and Turkish)

- **Addresses:** English stays at the root (`/`, `/work`, `/work/winbrella`); Turkish is under `/tr` (`/tr`, `/tr/work`, …). `/en/…` redirects to the address without the prefix. `src/middleware.ts` does this; the pages themselves live in `src/app/[locale]/`.
- **Switcher:** "EN / TR" at the top right, after Contact (on phones, before Menu). It opens the same page in the other language.
- **Where the words are:** every interface string is in `src/i18n/dictionaries/en.ts` and `tr.ts`. Project text in English stays in `src/data/projects.ts`; the Turkish version of each project is under `projects` in `tr.ts`. A missing Turkish string fails the build, so nothing shows up half-translated.
- **New project:** write it in `projects.ts` as before, then add its Turkish `sector`, `summary`, `highlight` and `content` under its id in `tr.ts`. Until then it shows in English on the Turkish site.
- **Big statements** (About, Offer): each line alternates big text and `{ small: "…" }` words. Two big pieces in a row run together without a space, so merge them into one string.
- **Capitals:** pages in Turkish capitalise the Turkish way (i → İ). English names (project titles, tech tags, URLs, the email address) are marked `lang="en"` so they stay WINBRELLA, not WİNBRELLA.
- **Contact form:** the server sends back message codes and the form shows them in the visitor's language. The email you receive says which site language the message came from.
- **SEO:** each page has a canonical address and hreflang links to its other version. The sitemap lists both languages, and the share image is drawn in each language.

**Adding Arabic later:** add `"ar"` to `src/i18n/config.ts` with `dir: "rtl"`, write `src/i18n/dictionaries/ar.ts` (TypeScript lists every missing key) and register it in `dictionaries/index.ts`. `<html dir>` follows the config. Still to do for Arabic: an Arabic font (Instrument Serif and Geist have no Arabic letters), and turning the remaining left/right CSS (about 20 rules, mostly in `home.css` and the hero label positions) into start/end. The header's rules are already start/end.

## Check before merging

1. **Highlights** in `src/data/projects.ts`. Each was taken from that project's own text, but check the wording:
   - Winbrella "Buyers in 53+ countries"
   - Menupedia "Menus in 5 languages"
   - Hangflow "Maintained since 2024"
   - Tüzemen "English and Turkish"
   - Hayat Goz "Booking in 3 languages"
   - Hastory "Consultation to patient history"
   - Detour "Editable after printing"
2. **Hidden projects:** Hayat Goz and Hastory have `hidden: true` in `src/data/projects.ts`, so they appear nowhere on the site and their pages return not found. Hastory's first screenshot shows the owner's name: replace it before showing that project again.
3. **Footer facts:** "Bursa, Turkey" and "English, Arabic, Turkish" come from the About text. Change them in `src/components/site/SiteFooter.tsx` if they move.
4. **Colours:** ground, ink and petrol were chosen for Vidakai (not taken from the reference site). They're the first four tokens in `src/styles/globals.css`; changing them recolours the whole site.
5. **Project clips:** a project with `video: true` plays its clips from `public/work/<id>/` in the hero, its work card, the cursor preview and the phone row; the others still show screenshots. Record the rest with `docs/project-video-prompt.md`. Winbrella, Hangflow, Menupedia, Tüzemen and Detour have clips so far.

## Before launch (unchanged)

1. **Vercel:** set `EMAIL_USER` and `EMAIL_PASS` (Gmail app password). Without them the form says it isn't working and points to email.
2. **Vercel:** connect the vidakai.com domain.
3. Run Lighthouse on the deployed site (mobile). The intro, the slideshow and smooth scroll add work the old design didn't have. The intro only plays once per session, and only the visible slides decode.

## Testing done

- Desktop at 1440×900:
  - every section while scrolling, plus the intro mid-play
  - hovers on the hero labels, project rows, case grid (preview over a card border) and phones
  - the contact card, `/work` and a case page
- Phone at 390×844: every section, the hero slideshow and the menu. There's no sideways scrolling.
- Reduced motion: no intro, all 96 text reveals visible straight away, and the header doesn't animate.
- No console errors.

## Known limits

- The scroll-driven effects (colour change, parallax, footer curtain) use scroll listeners and IntersectionObserver, so they work in every current browser.
- Rate limiting on the form is still per server instance (see `src/lib/contact.ts`).
- In local development inside a restricted network, Next's image optimizer needs `NODE_USE_ENV_PROXY=1` to reach UploadThing. This doesn't affect Vercel.
