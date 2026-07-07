# Embernote Branding Guide

## Brand overview
Embernote is a calm, premium home-fragrance brand: warm, sensory, clear, trustworthy, and never medically suggestive. Tagline: “Warm scents for slower rooms.”

## Color and typography
The burnt-amber accent is `brand` in `tailwind.config.ts`. Warm neutrals live in page/component classes. Editorial headings use the Tailwind `font-serif` stack; body copy uses the system sans stack.

## Photography direction
Use close candle details, natural window light, amber glass, clay, linen, wood, gift packaging, and lived-in rooms. Avoid harsh flash, neon, clinical styling, or visible third-party branding. Replace all launch images with owned or properly licensed assets.

## Product and scent copy
Lead with product type and useful fragrance detail. Describe top, heart, and base notes, strength, room, mood, format, and use duration. Avoid “non-toxic,” treatment claims, or promises about sleep, stress, or health.

## Products and scent families
Products live in `lib/data.ts`. New entries need a unique ID and slug plus scent, room, strength, safety, stock, pricing, and image fields. Add a scent family by introducing it consistently in product data; filters derive their options automatically.

## Seasonal collections
Use category `Seasonal`, a meaningful `createdAt`, `Seasonal` badge, and owned campaign art. Update the first object in `data/homeBanners.ts` for the launch story.

## Homepage banners
Banner data lives in `data/homeBanners.ts`. Recommended artwork is 1800×1000 or wider, with safe negative space for responsive crops. Keep titles short, subtitles useful, and descriptions specific. Reorder `HomeBanner` calls in `app/page.tsx`; remove a call to hide that banner. Use seasonal banners for launches, split banners for gifts, and compact banners for care education.

## Adapting to another candle brand
Update `components/chrome.tsx`, `app/layout.tsx`, `app/about/page.tsx`, legal files, product schema, README, colors, images, and all demo product copy. Then search the repository for `Embernote`, rebuild, and test mobile layouts.

## Files buyers commonly edit
- Store navigation/footer: `components/chrome.tsx`
- Homepage: `app/page.tsx`
- Products: `lib/data.ts`
- Banners: `data/homeBanners.ts`
- Legal pages: `app/privacy-policy`, `app/terms-and-conditions`, `app/refund-policy`, `app/shipping-policy`
- SEO: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`
