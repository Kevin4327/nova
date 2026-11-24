# Nova Seafood Restaurant — website

Astro 7 static site · TypeScript · Tailwind CSS v4 · GSAP ScrollTrigger · Lenis smooth scroll.
It builds to plain HTML/CSS/JS in `dist/`, which can be hosted anywhere (cPanel, Netlify, Cloudflare Pages, etc.).

## Requirements

Node **22.23+** (Astro 7 requirement). With nvm: `nvm use` (reads `.nvmrc`).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321. Shows **draft** menu items. Astro 7 runs it in the background; stop it with `npx astro dev stop` |
| `npm run build` | Type-check, then build the production site into `dist/`. Drafts are hidden |
| `npm run preview` | Serve the built `dist/` locally |
| `PUBLIC_SHOW_DRAFTS=true npm run build` | Build a client-review copy that includes the labelled drafts |

## Where things live

```
src/data/site.ts      ← contact details, hours, WhatsApp, map & review links
src/data/menu.ts      ← menu items and prices
src/data/photos.ts    ← photo registry (alt text + placeholder flags)
src/assets/photos/    ← photos (auto-converted to AVIF/WebP at build). CREDITS.md lists sources
src/sections/         ← homepage sections: Hero, Intro, Signature, Gallery, About, Reviews, Contact
src/pages/            ← index (home), menu, 404
src/components/       ← Header, Footer, WhatsApp button
src/scripts/motion.ts ← all scroll animation (Lenis + GSAP)
src/scripts/nav.ts    ← header state, mobile menu, active-section highlighting
src/styles/global.css ← design tokens (colours, fonts) and shared styles
```

## Updating the menu

Edit `src/data/menu.ts`, then rebuild.

```ts
{ name: "Grilled Red Snapper", description: "Whole fish, grilled, with garlic butter.",
  price: 4500, unit: "per fish", dietary: ["spicy"], verified: true }
```

- `price` is a number in LKR and renders as "LKR 4,500". For market-priced items, leave
  `price` out and set `priceLabel: "Market price — please ask"`.
- An item goes live **only** when `verified: true` and it has a price or a price label.
- `priceNote` / `marketNote` at the top of the file show a notice in the menu header.
- Categories with no visible items are hidden. If nothing is verified yet, the live menu page
  shows a "menu is being updated" message with WhatsApp and phone buttons.

## Updating hours

In `src/data/site.ts`:

```ts
hours: [{ days: "Monday – Sunday", open: "10:00", close: "22:00" }],
hoursNote: "Closed on Poya days",
```

The hours also feed the structured data (JSON-LD) automatically.

## Replacing photos

Overwrite the file in `src/assets/photos/` with the same name (any size ≥ 2000 px wide is fine,
because the build resizes and compresses it). Then update its `alt` text in `src/data/photos.ts`
and set `placeholder: false`.

## Deploy

1. Set the real domain in `astro.config.mjs` (`SITE_URL`) and `public/robots.txt`.
2. `npm run build`
3. Upload the **contents** of `dist/` to the web root (e.g. `public_html/`).
4. Enable HTTPS and submit `/sitemap-index.xml` in Google Search Console.

## Accessibility & motion

- Every animation is disabled for visitors who set "reduce motion" in their OS settings. Content
  is visible by default and is only hidden-then-revealed when JS runs and motion is allowed.
- Smooth scrolling and parallax are switched off on touch devices. The dish carousel becomes
  native swipe there.
- There is a skip link, keyboard-operable menu (Esc closes it, focus stays trapped inside while
  open), a keyboard-operable lightbox (arrow keys move between photos), visible focus rings, and
  one H1 per page.

## Reviews

The site has no hard-coded ratings or quotes. The section links to Google and Tripadvisor. For a
live Google feed later, use the Places API (New) from a small server-side endpoint with the
verified Place ID (it needs a billing account, and the key must stay off the frontend), or use a
paid widget. Record the cost in HANDOVER.md either way. Never scrape review sites.
