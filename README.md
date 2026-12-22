# Lex Resolvo — consultation platform, website

Second design direction for **Lex Resolvo Consultancy**, a legal consultancy in the UAE: a new visual
identity, a website built around booking a consultation, and the plan for the client app and admin panel
that come after it. Arabic, English and French.

<img src="docs/screenshots/home-en.webp" alt="The home page: the headline “Law, resolved.” above a row of five arched windows showing Fujairah, Abu Dhabi and Dubai, with the “How can we help?” bar across the bottom" width="100%">

- **Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lenis
- **Languages:** `/en/…`, `/ar/…` (right-to-left) and `/fr/…`, with automatic detection on `/`
- **Output:** every page is prerendered as static HTML; only `/api/contact` runs on the server
- **State of this branch:** a presentation build. Desktop only for now, light theme only, and **sample data
  throughout** (prices, advisors, availability, articles) — see [Content to confirm](#content-to-confirm-with-the-firm)

**Contents:** [A look at the site](#a-look-at-the-site) · [Getting started](#getting-started) ·
[The presentation studio](#the-presentation-studio) · [Identity directions and logos](#identity-directions-and-logos) ·
[The booking flow](#the-booking-flow) · [Where things live](#where-things-live) · [Editing content](#editing-content) ·
[Motion and scroll performance](#motion-and-scroll-performance) · [Photography](#photography) ·
[Scripts](#scripts) · [Forms and email](#forms-and-email) · [Branches](#branches) ·
[Content to confirm with the firm](#content-to-confirm-with-the-firm) · [Not on this branch yet](#not-on-this-branch-yet)

## A look at the site

Every picture below is the production build, captured by `scripts/readme-shots.mjs`. Stills leave out the
motion — the doors that open the site, the walk through the arch, the logos drawing themselves — so run it.

### Three languages

Each language is set in its own typefaces, and Arabic is mirrored end to end. The language menu shows a flag
per language; the choice is remembered for the next visit.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-ar.webp" alt="The home page in Arabic, right to left">
      <br><sub><b>Arabic.</b> Right to left, set in Alexandria.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-fr.webp" alt="The home page in French">
      <br><sub><b>French.</b> The headline is sized so that it always fits one line.</sub>
    </td>
  </tr>
</table>

### The home page

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-gate.webp" alt="Dubai Marina filling the screen, with the words “One country. Every jurisdiction.”">
      <br><sub><b>Through the arch.</b> Scrolling the first screen widens the central arch until its picture fills the page.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-departments.webp" alt="Eight department cards, each with an arched photograph and a small geometric glyph">
      <br><sub><b>Choose your department.</b> Nineteen practice areas regrouped into eight doors.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-how.webp" alt="Step cards travelling sideways: pick a time, meet your advisor">
      <br><sub><b>How it works.</b> The section pins and its four steps travel sideways with the scroll.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-emirates.webp" alt="A dotted map of the UAE with pins on Dubai, Abu Dhabi and Fujairah">
      <br><sub><b>Where we work.</b> A dotted map drawn from real coordinates, and the three offices.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-app.webp" alt="Two phones showing a chat and a home screen of the future client app">
      <br><sub><b>The app, previewed.</b> Drawn in code, in the site's own colours.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/mega-menu.webp" alt="The Services menu open, listing the eight departments beside an arched photograph">
      <br><sub><b>Services menu.</b> All eight departments one hover away, on every page.</sub>
    </td>
  </tr>
</table>

### Booking a consultation

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/booking.webp" alt="The booking flow on its third step, with a summary of the booking and its fee on the right">
      <br><sub><b>Six short steps.</b> The summary and the fee, VAT included, follow every choice.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/booking-ar.webp" alt="The booking flow in Arabic">
      <br><sub><b>In Arabic.</b> A link can open the flow with the department already chosen.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/department.webp" alt="The Company Formation and Licensing department page">
      <br><sub><b>A department.</b> Its services, each with its own “Book this” button.</sub>
    </td>
    <td width="50%" valign="top"></td>
  </tr>
</table>

### One site, four identities

The same pages in the other three identity directions, switched live from the studio.

<table>
  <tr>
    <td width="33%" valign="top">
      <img src="docs/screenshots/identity-dune.webp" alt="The home page in the Dune direction: sand, brown and copper, with the Gate logo">
      <br><sub><b>Dune</b> with the Gate logo.</sub>
    </td>
    <td width="33%" valign="top">
      <img src="docs/screenshots/identity-oasis.webp" alt="The home page in the Oasis direction: emerald and gold, with the Equilibrium logo">
      <br><sub><b>Oasis</b> with the Equilibrium logo.</sub>
    </td>
    <td width="33%" valign="top">
      <img src="docs/screenshots/identity-signal.webp" alt="The Arabic home page in the Signal direction: graphite and cobalt, with the Last word logo">
      <br><sub><b>Signal</b>, in Arabic, with the Last word logo.</sub>
    </td>
  </tr>
</table>

### The presentation studio

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/studio-panel.webp" alt="The studio drawer open: four identity directions, six logo concepts and links to the boards">
      <br><sub><b>The drawer.</b> Identity, logo, language and the four boards.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/studio-logo.webp" alt="The Gate logo concept on its stage, with its story and six variations">
      <br><sub><b>Logo lab.</b> Each concept with its story, variations and a “Use on the site” button.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/studio-identity.webp" alt="The Dune identity sheet: logo, colours, typefaces and the direction in use">
      <br><sub><b>Identity sheets.</b> Each direction drawn in its own colours and typefaces.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/studio-plan.webp" alt="A preview of the admin panel beside a phone showing the client app">
      <br><sub><b>Platform plan.</b> Website, client app and admin panel, and the order to build them.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/studio-logos.webp" alt="The six logo marks side by side: Resolve, Gate, Thread, Equilibrium, Last word and Meezan">
      <br><sub><b>Side by side.</b> The six marks at the same size.</sub>
    </td>
    <td width="50%" valign="top"></td>
  </tr>
</table>

## Getting started

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
npm run typecheck
```

Nothing has to be configured to run the site locally. Open `http://localhost:3000`, then the **Studio**
button in the bottom corner for everything that is being proposed.

## The presentation studio

The studio is how the work is shown to the firm. A floating button (bottom corner, every page) opens a drawer
that changes the **identity direction** and the **logo concept** on the whole site at once, switches
language, replays the opening curtain, and links to four boards:

| Board | Address | What it holds |
| --- | --- | --- |
| Overview | `/studio` | The four boards, what stayed from the first version, what is new, photo credits |
| Logo lab | `/studio/logo` | Six logo concepts: story, variations, side by side, and on real things |
| Identity sheets | `/studio/identity` | Four directions: logo, colours, typefaces, in use, design tokens |
| Platform plan | `/studio/plan` | Surfaces, roles, the booking journey, modules, admin preview, UAE specifics, roadmap |
| Ideas | `/studio/ideas` | Kept from the first version, new in this one, proposed next |

The choice is kept in the browser (`localStorage`) and applied before first paint, so it survives reloads
and never flashes. The studio pages exist in English and Arabic; French shows the English text.

**Before the site goes public**, set `NEXT_PUBLIC_STUDIO=off`: the button disappears and the footer links to
the studio go with it. The studio pages are already kept out of `sitemap.xml` and blocked in `robots.txt`.

## Identity directions and logos

Four directions and six logo concepts are defined once and can be combined freely.

| Direction | Mood | Typefaces (Latin · Arabic) |
| --- | --- | --- |
| **Tide** (default) | The firm's own navy, teal and steel blue, used lighter | Montserrat, Gelasio · Alexandria, IBM Plex Sans Arabic |
| **Dune** | Sand, oud brown and copper | Fraunces, DM Sans · El Messiri, Tajawal |
| **Oasis** | Emerald with a line of gold | Instrument Serif, Instrument Sans · Reem Kufi, Noto Kufi Arabic |
| **Signal** | Graphite, cobalt and an orange spark | Space Grotesk, Inter · Readex Pro |

Tide takes its colours and families from the brand kit the firm supplied (`design-tokens.css`).

| Logo | The idea |
| --- | --- |
| **Resolve** (default) | The L of Lex turns into the tick of Resolvo, inside a closed ring |
| **Gate** | L and R are the two leaves of an arched door, light in the seam |
| **Thread** | One unbroken line writes L, then R, then runs straight on |
| **Equilibrium** | The two O's of Resolvo hang from a beam as the pans of a balance |
| **Last word** | The final o is a full stop |
| **Meezan** | The current logo, unchanged, set in motion — the reference |

Where they live:

- `src/content/identities.ts` — names, moods, palettes and typeface names (what the studio lists).
- `src/app/globals.css` — one `[data-identity="…"]` block per direction: palette (`--c-*`), typefaces, weights,
  corner radii. Semantic tokens (`--bg`, `--ink`, `--brand`, `--accent` …) are derived from the palette, so a
  component never names a colour. Any element can carry `data-identity` to show another direction inside the page.
- `src/lib/fonts.ts` — the typefaces of all four directions. Only the default one is preloaded.
- `src/components/brand/Logos.tsx` — the six logos, drawn in code. They take their colours from
  `--logo-a / --logo-b / --logo-c`, so every logo works in every direction. Their animations are in `globals.css`.

To make another direction or logo the default, change `DEFAULT_IDENTITY` / `DEFAULT_LOGO` in `identities.ts`
(and re-run `npm run icons` for the browser icon and social card).

## The booking flow

`/book` is a working front end over sample data: department → service → format → time → details → confirm.

- A link can pre-select: `/book?dept=company-formation&service=free-zone`, or `/book?unsure=1` for a visitor
  who would rather describe the issue than name a department.
- The fee is itemised live: session price, 5% VAT, total. A 15-minute discovery call is free.
- Availability is generated: Monday to Friday, 09:00–17:30 (Friday until 12:00), about a third of the slots
  marked as taken — the same ones on every visit, and different ones per advisor.
- Confirming issues a reference (`LR-261223-7K2M`), offers a calendar file and a WhatsApp message, and stores
  the booking in the browser (`localStorage`, key `lr-bookings`). **Nothing is sent and nothing is charged.**

All of it comes from `src/content/booking.ts` and `src/content/departments.ts`. In the finished platform those
two files are replaced by the admin panel and an API; the screens stay.

## Where things live

```
src/
  app/
    [locale]/              home, services, services/[slug], book, about, insights, insights/[slug],
                           contact, studio (overview, logo, identity, plan, ideas)
    api/contact/route.ts   receives the contact form
    globals.css            identity directions, design tokens, motion, logo animations
    sitemap.ts · robots.ts · manifest.ts · icon.svg
  proxy.ts                 language detection + redirects from the old WordPress addresses
  components/
    brand/                 the six logos, the language flags
    layout/                header, footer, language menu, studio drawer, opening curtain
    home/                  the hero scene and the home-page sections
    booking/               the booking flow
    studio/                controls used by the studio boards
    forms/                 contact form, phone field with country code
    motion/                scroll reveals, counters, pinned sideways scroll, marquee, cursor label
    ui/                    buttons, headings, page head, glyphs, photographs
  content/                 ALL copy and data — this is what you edit to change the site
  lib/                     languages, fonts, SEO, form helpers, the studio's state
scripts/                   generators (photos, map, icons, brand kit) and visual QA helpers
docs/screenshots/          the pictures in this README
_legacy/                   snapshot of the old WordPress site — reference only
```

## Editing content

| File | What it holds |
| --- | --- |
| `en.ts` / `ar.ts` / `fr.ts` | Interface text. `ar.ts` and `fr.ts` must mirror `en.ts` — TypeScript flags a missing key. |
| `departments.ts` | The eight departments: titles, summaries, services and typical questions, in three languages. |
| `booking.ts` | Session lengths and prices, meeting formats, advisors, opening hours. |
| `insights.ts` | The articles, in three languages. |
| `identities.ts` | Identity directions and logo concepts. |
| `studio.ts` | Copy of the studio boards (English and Arabic). |
| `site.ts` | Phone, email, WhatsApp, social links, offices, routes. |
| `partners.ts` | Free zones, authorities and banks in the logo ribbons. |
| `photos.ts`, `uae-map.ts` | Generated — see [Scripts](#scripts). |

Items with three languages keep them side by side (`{ en, ar, fr }`), so a translation is never far from its
source. A headline may wrap one phrase in `*asterisks*`: it is set in the direction's accent style.

**Add a service:** add a line to its department in `departments.ts`. It appears on the department page, in the
booking flow and in the counters.

**Add a language:** add it to `locales` and `localeMeta` in `src/lib/i18n.ts`, draw its flag in
`components/brand/Flags.tsx`, add a dictionary file, and give every `{ en, ar, fr }` item its text —
TypeScript lists what is missing.

## Motion and scroll performance

- **The opening curtain** (first visit of a session): the logo draws itself on two closed doors, a seam of
  light appears, the doors part. Pure CSS, started by a small inline script before first paint.
- **The hero scene** is one pinned screen that lasts 2.7 screens of scrolling: the central arch is a full-screen
  picture behind an arch-shaped `clip-path` that widens with the scroll. Nothing is scaled up, so it stays sharp.
- **Scroll-linked values** come from Motion's `useScroll`. Opacity and transforms are handed to the browser as
  native view timelines and run off the main thread. One consequence worth knowing: a view timeline is inset
  by the scroller's `scroll-padding`, so `<html>` has none — anchor targets carry `scroll-mt-*` instead.
- **Reveals** use one shared `IntersectionObserver` that only flips a `data-in` attribute; the motion is CSS
  (`[data-reveal]` in `globals.css`). Headlines rise word by word; strokes draw; pictures open as arches.
- **Logos** animate with CSS: under `.lg-play`, on hover of `.lg-hover`, and inside the curtain.
- **Identity switching** uses a view transition that spreads from the swatch that was clicked.
- Motion respects `prefers-reduced-motion`; smooth scrolling is enabled on desktop pointers only.

`node scripts/qa-perf.mjs <url> [--cpu 4]` scrolls a page like a visitor and reports frame pacing. On the
production build the home page holds 60 fps with no long frames; with the processor slowed four times it
shows a single long frame in a full pass.

## Photography

The pictures are **placeholders from Wikimedia Commons**, each under a free licence (CC0, CC BY or CC BY-SA).
Author and licence travel with every picture in `src/content/photos.ts` and are listed on `/studio#credits`.

```bash
npm run photos             # fetch whatever is missing
npm run photos -- --force  # fetch everything again
```

To add one, put its Commons file title in the list at the top of `scripts/build-photos.mjs` and run the script.
The `duotone` option of `<Photo>` tints a picture with the current direction's colours.

Before launch the firm should supply its own photography: these are documentary pictures of varying quality,
and the UAE has no general freedom of panorama for recent buildings — a point for the firm's own review.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run photos` | Downloads the photographs and writes `src/content/photos.ts` (credits). |
| `npm run map` | Rebuilds the dotted map of the UAE (`src/content/uae-map.ts`). Needs `npm i --no-save world-atlas topojson-client d3-geo`. |
| `npm run icons` | Browser icon, home-screen icons and the social card, from the default logo. |
| `node scripts/build-brand-kit.mjs [url]` | Exports `brand-kit/`: per direction, the logos as transparent PNGs, an identity sheet and `design-tokens.css`. Needs the site running. Not committed. |
| `node scripts/readme-shots.mjs [url]` | Re-shoots the pictures in this README from a running production build. |
| `node scripts/qa-health.mjs <url>` | Loads every page in three languages and reports errors, overflow and hidden content. |
| `node scripts/qa-booking.mjs <url> <out.png> [locale]` | Drives the booking flow to its confirmation and lays the steps out as one image. |
| `node scripts/qa-walk.mjs`, `qa-shot.mjs`, `qa-sheet.mjs`, `qa-perf.mjs` | Screenshots of what is on screen at each scroll position, single captures, whole-page sheets, scroll smoothness. |

The QA and screenshot helpers need `npm i --no-save puppeteer-core` and use the installed Google Chrome.
`npm i --no-save` removes the other unsaved packages, so install the one you need last.

## Forms and email

The contact form posts to `/api/contact`. Configure delivery with environment variables (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) |
| `CONTACT_TO_EMAIL` | Where messages are sent (comma-separated for several addresses) |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `Lex Resolvo Website <website@lex-resolvo.com>` |
| `NEXT_PUBLIC_SITE_URL` | Public address of the site, used for canonical links and the sitemap |
| `NEXT_PUBLIC_STUDIO` | Set to `off` to hide the presentation studio |

Without the keys, a message sent in development is written to `.data/submissions.jsonl`; in production the
form shows an error and points to WhatsApp and email. Phone numbers go through `<PhoneField>` (country code
and number, sent as one field). The booking flow does not use this route: it is a demonstration.

## Branches

Each design direction lives on a branch of its own, so they can be run and compared side by side.

| Branch | Design |
| --- | --- |
| `main` | The first direction, built on the firm's existing identity: dark navy, steel blue and brass, Cormorant Garamond. English and Arabic, light and dark, the full content of the old site. |
| `platform-v2` | **This branch.** A new look built around booking a consultation: four identity directions and six logo concepts switchable live, eight departments, a six-step booking flow, Arabic / English / French, and the plan for the client app and admin panel. Light theme, desktop first, sample data. |

## Content to confirm with the firm

This branch is a proposal. Everything below is either a placeholder or a decision that belongs to the firm.

**Sample data, to be replaced**

- Consultation lengths and **prices** (free 15 minutes, AED 350, AED 600), and the 5% VAT line.
- **Advisors**: invented names, there to show how profiles will look. Only the founder is real.
- **Availability** and **working hours** (Monday to Friday, 9:00–18:00).
- The six **articles**: short general explanations written to show the format. They need legal review or
  replacement, and must not be published as they are.
- The figures in the admin-panel preview, and the durations in the roadmap (indicative).

**Wording and structure to review**

- The regrouping of nineteen practice areas into **eight departments**, their names and their service lists.
- **Disputes & Arbitration** is worded as strategy, preparation and counsel. Whether the firm can also say it
  represents clients before the courts depends on its licence — please confirm before changing the wording.
- The new line **“Law, resolved.”** (Arabic «لكل مسألة حلّ.», French « Le droit, résolu. »). The firm's existing
  line, “Where trust meets legal resolution”, is kept in the footer.
- The French translation of that existing line, and the Arabic spelling of the name (ليكس ريزولفو).
- “Free first consultation” appears as the free discovery call — confirm that the firm offers it.

**Carried over from the first version**

- The Abu Dhabi office has no published address yet.
- The founder's portrait is 230 px wide; a larger one is needed.
- Terms of Use, Privacy Policy and Legal Notice are not on this branch yet; the drafts are on `main`.

## Not on this branch yet

- Phone and tablet layouts (the page keeps its desktop width and scrolls sideways on small screens).
- A dark theme.
- Legal pages, careers, the company profile and the country pages of the first version.
- Anything behind the booking flow: accounts, payment, email and WhatsApp confirmations, the admin panel.
  The order to build them is on `/studio/plan`.
