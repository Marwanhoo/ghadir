# Lex Resolvo — website

Bilingual (English / Arabic) website for **Lex Resolvo Consultancy**, a legal consultancy headquartered in the UAE.
A redesign of the previous WordPress site, rebuilt with Next.js.

<img src="docs/screenshots/home-en.webp" alt="The home page in English: a dark navy hero reading “Where trust meets legal resolution”, with the “How can we help?” finder along the bottom" width="100%">

- **Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lenis
- **Languages:** `/en/…` and `/ar/…` (right-to-left), with automatic language detection on `/`
- **Themes:** light and dark, following the visitor's system setting until they choose
- **Output:** every page is prerendered as static HTML; only `/api/contact` runs on the server

**Contents:** [A look at the site](#a-look-at-the-site) · [Getting started](#getting-started) ·
[Where things live](#where-things-live) · [Editing content](#editing-content) ·
[The company profile](#the-company-profile) · [Motion and scroll performance](#motion-and-scroll-performance) ·
[Forms and email](#forms-and-email) · [Design system](#design-system) · [SEO](#seo) ·
[Regenerating assets](#regenerating-assets) · [Deployment](#deployment) · [Branches](#branches) ·
[Content to confirm with the firm](#content-to-confirm-with-the-firm)

## A look at the site

Every picture below is the production build, captured by `scripts/readme-shots.mjs`. Stills leave out the
motion — the hero receding under the next section, the ribbons, the counters — so run the site to see it move.

### English and Arabic

Arabic is not a translation dropped into the English layout. Every page is mirrored end to end, arrows
included, and set in its own typefaces (Markazi Text and IBM Plex Sans Arabic).

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-ar.webp" alt="The home page in Arabic, laid out right to left">
      <br><sub><b>Home, in Arabic.</b> The same hero as above, right to left.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-band-ar.webp" alt="Counters and the two word ribbons on the Arabic home page">
      <br><sub><b>The word band.</b> Two ribbons gliding in opposite directions: the firm's vocabulary over its values.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/profile.webp" alt="The company profile in English, with the contents rail on the left">
      <br><sub><b>Company profile, English.</b> Contents rail on the left.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/profile-ar.webp" alt="The company profile in Arabic, with the contents rail on the right">
      <br><sub><b>Company profile, Arabic.</b> The same chapter, with the rail on the right.</sub>
    </td>
  </tr>
</table>

### Light and dark

The site follows the visitor's system setting until they pick a theme; the switch spreads from the toggle as
a circular reveal. The hero, the footer and the call-to-action bands stay dark in both.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-practice.webp" alt="The practice index on the home page, light theme">
      <br><sub><b>Light.</b> The practice index: nineteen areas, each with its own page.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-practice-dark.webp" alt="The practice index on the home page, dark theme">
      <br><sub><b>Dark.</b> The same section, same tokens, other theme.</sub>
    </td>
  </tr>
</table>

### The home page

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-band.webp" alt="Four counters above the two word ribbons">
      <br><sub><b>Figures and the word band.</b> The counters count up from zero as they scroll into view.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-commitments.webp" alt="A dark section with numbered cards that scroll sideways">
      <br><sub><b>Ten commitments.</b> The section pins in place and its cards travel sideways as the page scrolls.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-network.webp" alt="A list of nine jurisdictions beside a dotted map">
      <br><sub><b>The network.</b> Nine jurisdictions listed beside a dotted map.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-partners.webp" alt="Two ribbons of free-zone and authority logos above a row of bank logos">
      <br><sub><b>Relationships.</b> Free zones, authorities and banks, as logo ribbons in full colour.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-engagement.webp" alt="Five cards comparing engagement models">
      <br><sub><b>Engagement models.</b> From a single matter to an outsourced legal function.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/home-closing.webp" alt="The closing band of the home page: “Let's resolve it — together”">
      <br><sub><b>The closing band.</b> Book a consultation, or open a WhatsApp chat.</sub>
    </td>
  </tr>
</table>

### Inner pages

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/mega-menu.webp" alt="The Expertise menu open, listing nineteen practice areas in three columns">
      <br><sub><b>Expertise menu.</b> All nineteen practice areas, one hover away on every page.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/expertise-detail.webp" alt="The Banking and Finance practice page">
      <br><sub><b>A practice area.</b> Every inner page opens on a pinned hero that the content slides over.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/contact.webp" alt="The contact form, with a country-code picker and an attachments area">
      <br><sub><b>Contact.</b> Country code and number, attachments (PDF or photos) and an optional link.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/planner.webp" alt="The business setup planner on its second question">
      <br><sub><b>Business setup planner.</b> Seven short questions; an advisor replies with a route.</sub>
    </td>
  </tr>
</table>

### On a phone

<table>
  <tr>
    <td width="25%" valign="top">
      <img src="docs/screenshots/phone-home.webp" alt="The home page on a phone">
      <br><sub><b>Home.</b></sub>
    </td>
    <td width="25%" valign="top">
      <img src="docs/screenshots/phone-menu.webp" alt="The full-screen menu on a phone">
      <br><sub><b>Menu.</b> Full screen, numbered.</sub>
    </td>
    <td width="25%" valign="top">
      <img src="docs/screenshots/phone-dock-ar-dark.webp" alt="The Arabic home page on a phone in the dark theme, with the call, WhatsApp and booking dock along the bottom">
      <br><sub><b>Arabic, dark.</b> The dock keeps call, WhatsApp and booking within reach.</sub>
    </td>
    <td width="25%" valign="top">
      <img src="docs/screenshots/phone-profile.webp" alt="The company profile on a phone, with a chapter progress bar under the header">
      <br><sub><b>Company profile.</b> A “chapter 04 / 13” bar replaces the contents rail.</sub>
    </td>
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

Nothing has to be configured to run the site locally; `.env.example` lists what a deployment needs
(see [Forms and email](#forms-and-email)).

## Where things live

```
src/
  app/
    [locale]/              all pages (home, about, profile, expertise, team, clients, insights,
                           careers, contact, offices, network, business-setup, legal pages)
    api/contact/route.ts   receives every form on the site
    globals.css            design tokens (colours, type, motion) for both themes
    sitemap.ts · robots.ts · manifest.ts · icon.svg
  proxy.ts                 language detection + redirects from the old WordPress URLs
  components/
    brand/                 the logo, vectorised from the firm's own artwork
    layout/                header, mega menu, mobile menu, footer, theme + language switches
    sections/              page sections (hero, practice index, map, reviews, …)
    forms/                 contact form (country codes, attachments, link), careers form,
                           business-setup planner, newsletter
    motion/                scroll reveals, parallax, counters, pinned horizontal scroll
    ui/                    buttons, headings, icons
  content/                 ALL copy and data — this is what you edit to change the site
  lib/                     i18n helpers, fonts, SEO/metadata, form helpers
scripts/                   one-off generators (images, logo, map), visual QA helpers, README screenshots
docs/screenshots/          the pictures in this README
_legacy/                   snapshot of the old WordPress site (pages, text, media) — reference only
```

## Editing content

Everything visible on the site comes from `src/content/`:

| File | What it holds |
| --- | --- |
| `en.ts` / `ar.ts` | All interface text and page copy. `ar.ts` must mirror `en.ts` exactly — TypeScript will flag a missing key. |
| `practice.ts` | The 19 practice areas (title, summary, overview, services, focus areas) in both languages. |
| `network.ts` | The nine jurisdictions. |
| `articles.ts` | Insights articles, written as simple blocks (paragraphs, headings, lists). |
| `partners.ts` | Banks, free zones and authorities shown in the logo ribbons. |
| `site.ts` | Phone, email, WhatsApp number, social links, the company-profile PDF. |
| `dial-codes.ts` | International dialling codes for the phone fields (country names come from the browser, in the visitor's language). |

Headlines may wrap one phrase in `*asterisks*` — it is rendered in the accent style
(italic brass in English, brass in Arabic).

**Add a practice area:** add an entry to `base`, `en` and `ar` in `practice.ts`, then drop an image at
`public/images/practice/<slug>.webp`. The page, menu entry, sitemap entry and links appear automatically.

**Add an article:** add an entry to `base`, `en` and `ar` in `articles.ts`.

## The company profile

`/profile` is the web edition of the corporate profile: thirteen chapters on one scrolling page, with a
contents rail on desktop and a "chapter 04 / 13" progress bar on phones. It reuses the copy in
`en.ts` / `ar.ts` (vision, mission, principles, approach, client structures, sectors, engagement models),
so editing the content once updates both the site and the profile.

The download button at the end points to `site.profilePdf` in `src/content/site.ts` — currently the PDF the
firm already publishes. A copy of that file sits at the same path under `public/wp-content/…`, so the address
keeps working after the domain moves to this site. When the new PDF is ready, replace the file (or the link).

## Motion and scroll performance

The site is built so that scrolling never waits on JavaScript:

- **Entrances** (hero, page headers, the first-visit logo intro) are CSS animations.
- **Reveals** use one shared `IntersectionObserver` that only flips a `data-in` attribute; the motion is CSS.
- **Scroll-linked effects** — the hero receding under the next section, the lean of the word band, chapter
  numerals, the closing headline — use CSS scroll timelines (`.sd-*` classes in `globals.css`), which the
  browser runs on the compositor thread. Browsers without support simply show the finished state.
  A `view()` timeline follows the nearest scrolling ancestor, and `overflow: hidden` counts as one: a
  section that contains `.sd-drift` / `.sd-zoom` must clip with `overflow-clip`, or the effect stands still.
- **The word band** on the home page is two CSS marquees travelling in opposite directions — the firm's
  vocabulary (`band.lexicon`) and its values (`band.values`) in `en.ts` / `ar.ts`. Its speed follows the
  amount of text, so adding or removing words does not change the pace.
- **Layering** (`CoverUnder`, `RevealUnder`, `.sheet`) is plain sticky positioning: a pinned hero, sections
  that slide over each other like sheets, and a footer revealed from beneath the page.
- JavaScript-driven motion is limited to things that need it: the pinned horizontal section, counters,
  the cursor-following image preview, the map, the planner.
- No `backdrop-filter` on moving elements, no permanent `will-change`, no blend modes on the logo ribbons.

`node scripts/qa-perf.mjs <url> [--mobile] [--cpu 4]` scrolls a page like a visitor and reports frame
pacing (it needs `npm i --no-save puppeteer-core`). On the production build the home page holds 60 fps with
no long frames, including on an emulated phone with the processor slowed four times.

Other helpers in `scripts/` (same requirement): `qa-walk.mjs` captures a page as a grid of what is on screen
at each scroll position (use it for the home page — a single full-page capture breaks above 16,000 px),
`qa-sheet.mjs` lays a whole inner page out as one image, `qa-health.mjs` sweeps every page for errors and
overflow, `qa-flows.mjs` and `qa-contact.mjs` drive the menus, the planner and the contact form.

## Forms and email

All forms post to `/api/contact`. Configure delivery with environment variables (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) |
| `CONTACT_TO_EMAIL` | Where submissions are sent (comma-separated for several addresses) |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `Lex Resolvo Website <website@lex-resolvo.com>` |
| `NEXT_PUBLIC_SITE_URL` | Public address of the site, used for canonical links and the sitemap |

Behaviour:

- **Configured** → submissions are emailed, with any files attached.
- **Not configured, development** → submissions are written to `.data/submissions.jsonl` (files to `.data/uploads/`) so nothing is lost while building.
- **Not configured, production** → the form shows an error and offers to send the same details by WhatsApp or email instead.

Spam protection: a hidden honeypot field and a simple per-address rate limit.

What the forms collect:

- **Phone** — a country code (every country, the firm's nine jurisdictions first; the UAE is preselected)
  and the number. A number typed or pasted in international form (`+44 …`, `0044 …`) selects its country by
  itself, and the leading zero of a local number is dropped, so the firm receives `+971 50 123 4567`.
- **Attachments** (contact and jurisdiction enquiry forms) — up to 5 PDF files or pictures (JPG, PNG, WebP,
  HEIC), picked or dropped onto the form. Large photographs are scaled down in the browser before upload.
- **Link** (same forms) — an optional web address, e.g. a shared folder; `https://` is added when missing.
- **CV** (careers form) — one PDF, DOC or DOCX file.

Upload limits: the files of one submission may total **4 MB** by default. That keeps the request under the
4.5 MB cap of serverless hosts such as Vercel; on a Node server set `NEXT_PUBLIC_UPLOAD_MAX_MB` (up to 25)
before building and the limit, the server check and the hints beside the fields all follow. The server
refuses a larger request without reading it into memory, and checks every file by its content rather than
its name — a file that is not really a PDF, an image or a Word document is rejected.

## Design system

Colours, type and motion are defined once in `src/app/globals.css`:

- Brand colours were sampled from the official logo: navy `#1F3D49`, steel blue `#3E7496`, graphite `#6D6E71`, with a brass accent.
- `[data-theme="light" | "dark"]` switch the tokens; `.surface-dark` keeps a section dark in both themes (hero, footer, call-to-action bands).
- Type: Cormorant Garamond + IBM Plex Sans (Latin), Markazi Text + IBM Plex Sans Arabic (Arabic), all self-hosted by `next/font`.
- Motion respects `prefers-reduced-motion`; smooth scrolling is enabled on desktop pointers only.

## SEO

- Localised titles and descriptions, canonical URLs and `hreflang` alternates on every page
- `sitemap.xml`, `robots.txt`, web manifest, Open Graph image
- JSON-LD: `LegalService`, `FAQPage`, `BreadcrumbList`, `Article`, `Person`
- Permanent redirects from the old WordPress URLs (`/about-us`, `/our-expertise`, `/lawyers`, …) in `src/proxy.ts`

## Regenerating assets

```bash
npm run assets   # images, logo paths, icons and the social card, from _legacy/media
npm run map      # dotted map (needs: npm i --no-save world-atlas topojson-client d3-geo)
```

The pictures in this README are regenerated from a running production build:

```bash
npm run build && npm start                               # in one terminal
node scripts/readme-shots.mjs http://localhost:3000      # in another; needs: npm i --no-save puppeteer-core
```

The list of pictures — page, theme, screen size, where to scroll — is at the top of that script.

## Deployment

Any host that runs Next.js works (Vercel, or a Node server with `npm run build && npm start`).
Set the environment variables above, point the domain at the host, and the old URLs will redirect on their own.

## Branches

Each design direction lives on a branch of its own, so they can be run and compared side by side.

| Branch | Design |
| --- | --- |
| `main` | The first direction, built on the firm's existing identity: navy, steel blue and brass sampled from the logo, Cormorant Garamond with Markazi Text. Everything in this README describes it. |

## Content to confirm with the firm

These came from the old site as-is, or had to be drafted, and should be reviewed before launch:

- **Terms of Use** and **Legal Notice** were empty on the old site — the text here is a draft for legal review.
- The founder's biography differed between two old pages (10,000 vs 50,000 agreements; the university of the law degree). The site uses the more recent "About" wording.
- The Abu Dhabi office has no published address yet; a high-resolution founder portrait would improve the People page (the only photo available is 115 px).
- Claims softened or left out for regulatory caution: "95% success rate", "Risk-free business growth"; named testimonials from the old "Our Clients" page (kept in `_legacy/`, not published). "Round-the-clock availability" and "free first consultation" are kept and should be confirmed.
- The company-profile PDF is 32 MB — the firm plans to produce a new one; the web edition at `/profile` is the primary version meanwhile.
- The contact form now accepts documents and photographs. The Privacy Policy should say so ("Information we collect"), and the firm may want a line asking visitors not to send confidential documents before an engagement is confirmed (the Terms already say this).
- The Arabic name of the third founding principle was changed from «العملية» to «الواقعية» (on its own, «العملية» reads as "the operation"). Revert in `ar.ts` if the firm prefers the original.
