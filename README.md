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
  `lib/site.ts`. Everything marked `/* REPLACE: ... */` needs a real value
  before launch — especially `site.url`, `site.email`, and `site.phone`.
- **Page copy**: each page lives in `app/<page>/page.tsx`; shared sections
  are in `components/` (e.g. `Faq.tsx`, `PricingTiers.tsx`, `Hero.tsx`).
  Copy is plain JSX text — edit and rebuild.
- **Hidden-section content** (projects, testimonials, client logos):
  `lib/content.ts`.

## How to swap images & the logo

The signature visuals (hero browser mockup, Google search phone, laptop+phone
responsive shot, before/after comparison) are **hand-built HTML/CSS
components** in `components/mockups/` — they're crisp at any size and add
zero image weight. Edit them like any other component, or replace one with a
real screenshot by dropping a file in `public/images/` and swapping the JSX
(each file's header comment shows how).

Photo slots (chef, landscaper, founder headshot, client screenshots) use the
`PlaceholderImage` component and are labeled `REPLACE: …` right on the page.
To fill one in:

1. Drop the file into `public/images/` (e.g. `public/images/chef.jpg`).
2. Find the matching `<PlaceholderImage label="REPLACE: chef photo" … />`
   and add `src="/images/chef.jpg"`. The dashed placeholder styling
   disappears automatically.

**Logo:** the current logo is a generated placeholder (wordmark + pin-as-
upward-arrow symbol). When the real logo arrives:

- `components/Logo.tsx` — used in the nav and footer (full lockup).
- `app/icon.svg` — the favicon (symbol only). Keep both in sync.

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

1. Push this repo to GitHub.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build settings are auto-detected from `netlify.toml`
   (build: `npm run build`, publish: `out`). Deploy.
4. After the first deploy, check **Forms** in the Netlify dashboard — the
   "quote" form should be listed. Add a form notification to your email.
5. Point your domain at Netlify (**Domain settings → Add custom domain**),
   then update `site.url` in `lib/site.ts` and redeploy so metadata,
   sitemap, and Open Graph URLs use the real domain.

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
