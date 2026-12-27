# Handover: Vidakai Studio redesign (editorial motion)

Last updated: 2026-12-27 (new positioning: a web service, not only design; new logo; Services section). Work is on the `redesign` branch, which also holds the spec (`docs/redesign-spec.md`). `main` still has the previous "Drawing Set" design, which is saved as the `template-08` repository.

## Status

The new design is built and passes `pnpm check`, `pnpm test` (4 of 4) and `pnpm build`. Every route is static. The home page ships 124 kB of first-load JavaScript.

Direction: warm grey and rust, huge serif capitals next to tiny mono labels, the page changing colour as you scroll, and every picture and line of text arriving through motion. The full effect list with timings is in `docs/redesign-spec.md`; how to use the tokens is in `DESIGN.md`.

## Home page, top to bottom

1. **Intro** (first visit of a session only): ink screen, four dots arrive and give way to the logo, the name types itself, then the ink dissolves in pixel grain.
2. **Hero:** the five client sites (Winbrella, Menupedia, Hangflow, Tüzemen, Detour) as clips (or screenshots, for projects without `video: true` in `src/data/projects.ts`) under a dark wash, changing every 6.5s in a diagonal pixel wave (phone screenshots on phones). The four process steps sit around the title as labels; hovering one opens a plate with its duration and description. A "Now showing" card counts down to the next slide and links to that project; hovering it pauses the countdown.
3. **Projects list:** the intro line and every project (name, highlight, sector). The row under the pointer lights up and the others step back.
4. **About:** a statement and three short paragraphs.
5. **Services:** what's taken care of, one row each (`services` in the dictionaries). Check that every row is really offered before adding one.
6. **Process** (Brief, Build, Launch, Care): `studio.yml` types itself out; a 3D sphere of four rings (one per step) that leans towards the cursor and can be dragged; the steps in words.
7. **Selected work** (the page turns ink): Winbrella, Menupedia, Hangflow, Tüzemen and Detour, pictures in grain, a phone preview of each site following the cursor.
8. **Studio designs and what's included:** a statement, four phone screens with parallax, the ten studio designs (each row opens its live demo; the repositories are still named template-01 … template-10) and the included list, the two timelines.
9. **Footer** (petrol): curtain reveal, four circles, contact button, links.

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

## Languages (English, Turkish, Arabic)

- **Addresses:** English stays at the root (`/`, `/work`, `/work/winbrella`); Turkish is under `/tr` and Arabic under `/ar`. `/en/…` redirects to the address without the prefix. `src/middleware.ts` does this; the pages themselves live in `src/app/[locale]/`.
- **Switcher:** "EN / TR / عربي" at the top right, after Contact (on phones, before Menu). It opens the same page in the other language.
- **Where the words are:** every interface string is in `src/i18n/dictionaries/en.ts`, `tr.ts` and `ar.ts`. Project text in English stays in `src/data/projects.ts`; the translations of each project are under `projects` in `tr.ts` and `ar.ts`. A missing string fails the build, so nothing shows up half-translated.
- **New project:** write it in `projects.ts` as before, then add its `sector`, `summary`, `highlight` and `content` under its id in `tr.ts` and `ar.ts`. Until then it shows in English on those sites.
- **Big statements** (About, Offer): each line alternates big text and `{ small: "…" }` words. Two big pieces in a row run together without a space, so merge them into one string.
- **Capitals:** Turkish pages capitalise the Turkish way (i → İ). English names (project titles, tech tags, URLs, the email address) are marked `lang="en"` so they stay WINBRELLA, not WİNBRELLA.
- **Contact form:** the server sends back message codes and the form shows them in the visitor's language. The email you receive says which site language the message came from.
- **SEO:** each page has a canonical address and hreflang links to its other versions. The sitemap lists every language, and the share image is drawn in English and Turkish (Arabic pages use the English card, because the image renderer can't join Arabic letters).

### Arabic specifics

- **Direction:** `<html dir="rtl">` comes from `src/i18n/config.ts`. Layout rules use start/end (`margin-inline-start`, `inset-inline-end`, …), so the page mirrors itself. A few rules stay left/right on purpose because JavaScript positions those elements from cursor coordinates (the work-card cursor preview, the phone plate, the sphere labels). The hero mirrors its step labels in `Hero.tsx`.
- **Fonts (Arabic pages only):** Aref Ruqaa (Ruqaa handwriting) for headings and the big and small statement words, Noto Naskh Arabic for smaller serif text, IBM Plex Sans Arabic for text and labels. Each stack starts with the Latin font, so Latin names keep their design. English and Turkish pages load none of them. Arabic has no capitals, so letter-spacing is off for Arabic and its headings get more line height (end of `src/styles/globals.css`).
- **Stays left to right inside Arabic:** the `studio.yml` block (its Arabic phrases are isolated so each line keeps its order), URLs, the email address, the WhatsApp number, design numbers (D-01) and the copyright line.
- **Letter shuffle:** Arabic letters shuffle and flicker through other Arabic letters.
- **Wording:** Modern Standard Arabic for descriptions, with a light Iraqi touch in short, friendly lines (يلّا نبدي بموقعك، شنو يشمل، شوف المشروع، راح يجيك الرد، مو مضبوط). Digits are Western (1, 2, 3).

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
