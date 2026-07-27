# FoundOnlineNow — Marketing Website

Fast, modern, SEO-ready marketing site for FoundOnlineNow, built with
**Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion** and
deployed as a fully static export to **Netlify** (zero ongoing cost, forms
included, no backend).

## Quick start

```bash
npm install
npm run dev      # local dev server at http://localhost:3000
npm run build    # production build → static site in ./out
```

## Pages

| Route        | Purpose                                                      |
| ------------ | ------------------------------------------------------------ |
| `/`          | Home — hero, segmentation, value cards, SEO explainer, process, pricing teaser, FAQ, quote form |
| `/services/` | Services & pricing — three tiers, Care Plan, custom projects, before/after |
| `/about/`    | Founder story + "how we're different"                        |
| `/contact/`  | The conversion page — 4-field quote form, email, phone       |
| `/work/`     | Portfolio — **built but hidden** (see feature flags below)   |

## How to edit copy

- **Site-wide details** (name, email, phone, socials, production URL):
  `lib/site.ts`. Email and phone are set to the real values
  (foundonlinenow@protonmail.com / (469) 403-7520). Still to update before
  launch: `site.url` (your production domain) and the social links.
- **Page copy**: each page lives in `app/<page>/page.tsx`; shared sections
  are in `components/` (e.g. `Faq.tsx`, `PricingTiers.tsx`, `Hero.tsx`).
  Copy is plain JSX text — edit and rebuild.
- **Hidden-section content** (projects, testimonials, client logos):
  `lib/content.ts`.

## How to swap images & the logo

The signature visuals — the Laurel & Oak hero browser mockup with floating
review/reservation cards, the "landscaper near me" Google search phone, the
Apexion laptop+phone responsive shot, and the OLD vs NEW website comparison
— are **hand-built HTML/CSS/SVG recreations of the provided image assets**,
living in `components/mockups/`. They match the source graphics closely,
stay razor-sharp at any size, and add zero image weight (better LCP than
raster screenshots). To use an original raster file instead, drop it in
`public/images/` and swap the component's JSX for an `<img>` (each file's
header comment shows how).

**Photos (v2 upgrade):** the chef photo, landscaper photo, and founder
headshot couldn't be embedded as files in this build, so those spots ship
with finished-looking designs instead of photos:

- Services "who we help" → a trades icon grid. To upgrade: add
  `public/images/chef.jpg` + `public/images/landscaper.jpg` and follow the
  `PHOTO UPGRADE (v2)` comment in `app/services/page.tsx`.
- About founder panel → a branded card. To upgrade: add
  `public/images/founder.jpg` and follow the `PHOTO UPGRADE (v2)` comment
  in `app/about/page.tsx`.

Client screenshots/testimonial photos (hidden sections) use the
`PlaceholderImage` component — pass `src="/images/…"` once files exist.

**Logo:** `components/Logo.tsx` renders the pin-with-magnifying-glass
symbol (an exact SVG recreation of the provided logo file) plus the
wordmark; `app/icon.svg` is the favicon. Keep both in sync. To use the
original raster logo instead, drop it in `public/images/` and replace the
SVG in `LogoSymbol`.

## How to enable the hidden sections

Three sections are fully built but ship dark until you have real content.
Flip flags in `lib/site.ts`, then rebuild/redeploy:

```ts
export const flags = {
  showWork: false,         // → true: publishes /work/, adds "Work" to nav +
                           //   footer + sitemap, shows the home WorkGrid,
                           //   and switches the hero's secondary button to
                           //   "See Our Work"
  showTestimonials: false, // → true: shows the home testimonials section
  showTrustStrip: false,   // → true: shows the "Trusted by" logo strip +
                           //   rating badge under the hero
};
```

Before flipping, fill in the real content in `lib/content.ts` (projects,
testimonials, logos) — and update the rating badge in
`components/TrustStrip.tsx` with your real review score and source.

## Forms (Netlify Forms — no backend)

The quote form appears on the home page, services page, and `/contact/`.
It's wired to Netlify Forms:

- `public/__forms.html` holds the static form definition Netlify scans at
  deploy time.
- `components/QuoteForm.tsx` POSTs urlencoded data to that file's path.
- Submissions arrive in the Netlify dashboard → **Forms → "quote"**, with a
  hidden `context` field telling you which CTA sent the visitor
  (e.g. `redesign`, `free-audit`, `custom-project`).

Set up email notifications in Netlify: **Site settings → Forms →
Form notifications**. If you ever add a field, add it to **both** files —
but think twice: every extra field loses inquiries.

Forms only work on the deployed Netlify site, not `npm run dev` (locally the
POST target doesn't accept POSTs, so you'll see the graceful error state
with the email fallback).

## Deploy to Netlify

**Option A — connect the repo (recommended):**

1. Push this repo to GitHub.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build settings are auto-detected from `netlify.toml`
   (build: `npm run build`, publish: `out`). Deploy.

**Option B — drag & drop (fastest):**

1. Run `npm run build` locally (or use the pre-built zip).
2. Go to https://app.netlify.com/drop and drag the **`out` folder** (the
   folder itself, not a zip of the repo) onto the page.
3. Note: with drag & drop you'll re-upload after every edit; connecting the
   repo (Option A) rebuilds automatically on every push.

**After the first deploy (either option):**

1. Check **Forms** in the Netlify dashboard — the "quote" form should be
   listed. Add a form notification to foundonlinenow@protonmail.com under
   **Site settings → Forms → Form notifications**.
2. Point your domain at Netlify (**Domain settings → Add custom domain**),
   then update `site.url` in `lib/site.ts` and rebuild/redeploy so
   metadata, sitemap, and Open Graph URLs use the real domain.

## Motion system (GSAP + Lenis)

The site uses the standard award-site stack — [Lenis](https://github.com/darkroomengineering/lenis)
smooth scrolling synced to [GSAP ScrollTrigger](https://gsap.com) (GSAP and
all its premium plugins, including SplitText, are free since the Webflow
acquisition). Everything degrades gracefully: reduced-motion users get a
fully static site, and all content is in the server-rendered HTML for SEO.

- `components/motion/SmoothScroll.tsx` — Lenis + ScrollTrigger sync,
  smooth same-page anchor scrolling. Mounted once in `app/layout.tsx`.
- `components/DoorReveal.tsx` — **the signature**: the pinned, scroll-
  scrubbed door section on the home page ("Most businesses are invisible
  online." → doors swing open → "Yours won't be."). Tune the timeline
  timings there; `end: "+=260%"` controls how long the pin lasts.
- `components/motion/SplitReveal.tsx` — masked line-by-line headline
  reveals (SplitText). Used by `SectionHeading` and the page `h1`s.
- `components/Process.tsx` — horizontally-pinned "How it works" on
  desktop; vertical list on mobile/reduced-motion.
- `components/Hero.tsx` — orchestrated entrance timeline + scroll
  parallax on the mockup.
- `components/motion/ScrollProgress.tsx` — the hairline progress bar
  under the nav.
- `components/TradesMarquee.tsx` — CSS-only marquee strip (auto-paused
  for reduced motion).

To slow/speed the door, change the `end` percentage and the timeline
position parameters (the fourth argument of each `.to()`/`.fromTo()`).

## SEO notes

- Per-page `<title>`, meta description, canonical, and Open Graph tags are
  set in each `page.tsx` via the Metadata API.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and
  `/robots.txt` at build time (the hidden Work page stays out of the
  sitemap and is `noindex` until published).
- Structured data (`ProfessionalService` JSON-LD) is embedded in
  `app/layout.tsx`.
- The site is a fully static export — no server rendering, tiny JS bundle,
  fast LCP out of the box.
