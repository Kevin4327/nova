# Handover — open items before launch

Everything waiting on the restaurant is marked `TODO` in the code.

## 🔴 Blocking launch

| Item | Where | State now |
|---|---|---|
| **Replace all 10 photos** with Nova's own | `src/assets/photos/` + `src/data/photos.ts` | Free Unsplash stock used as **design placeholders** (see `CREDITS.md`). They are not Nova's dishes or premises, so they must not stay at launch. The beach photo is Mirissa, not Bentota. |
| Full menu with confirmed LKR prices | `src/data/menu.ts` | Only unpriced drafts taken from reviews. The live build shows "menu being updated" instead. |
| Market-price rule, units, tax/service charge | `src/data/menu.ts` → `marketNote`, `priceNote`, `priceLabel`, `unit` | Unknown |
| Opening hours and holiday exceptions | `src/data/site.ts` → `hours` | Listings conflict. The site asks guests to call or WhatsApp first. |
| Live domain | `astro.config.mjs`, `public/robots.txt` | `novaseafood.example` placeholder |
| Verified Google Maps pin / Business Profile | `src/data/site.ts` → `mapEmbedUrl`, `googleProfileUrl`, `directionsUrl` | Uses a name search, not a verified pin |
| Phone number is on WhatsApp | `src/data/site.ts` | Taken from listings, unverified |

## 🟠 For a complete site

- Approved restaurant story for About (`src/sections/About.astro`). The current copy is neutral.
- Confirm the 5 homepage highlight dishes (`src/sections/Signature.astro`).
- Confirm the email `novabentota@gmail.com`.
- Safe directions to the entrance (the restaurant is near the railway line). The site currently says "call us if unsure".
- Logo (SVG). The site uses a type wordmark for now.
- Facebook / Instagram URLs → `site.social`. They also feed schema.org `sameAs`.
- Pin coordinates → `site.geo` (structured data).
- A 1200×630 social-share photo (pass `ogImage` in `src/layouts/Base.astro` usage).
- Payment methods, reservations, takeaway/delivery. Nothing about these is claimed on the site.
- Dietary/allergen tags (supported, none set).

## Deliberately not included

No review quotes, star ratings, review counts or award badges. No claims of sea views,
beachfront seating, delivery, card payments or reservations.

## Third-party services

| Service | Cost |
|---|---|
| Fonts (Instrument Serif, Bricolage Grotesque) | Free. Self-hosted via Fontsource, no Google Fonts request |
| Google Maps embed | Free, no key |
| Live Google reviews (optional, not built) | Places API billed per request, or a paid widget (monthly) |

## QA done

- `astro check`: 0 errors, 0 warnings.
- Production build: draft items are absent from `dist/menu/`, and the fallback message is shown.
- Playwright + Chrome screenshots at 1440×900 and 390×844 while scrolling through both pages: no console errors.
- Total JS ≈ 50 KB gzipped. Images are served as AVIF/WebP with responsive `srcset`.

## QA still to do

Safari / Firefox / real phones (especially WhatsApp deep links), Lighthouse once real photos
are in, Rich Results Test once the domain is live.
