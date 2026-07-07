# Embernote Candle & Home Fragrance Ecommerce Template

A warm, editorial Next.js storefront for candles, wax melts, reed diffusers, room sprays, refills, seasonal collections, and gift sets.

## Features
- Responsive three-image homepage carousel
- 34 editable starter products
- Search, compound filters, wishlist, cart, recently viewed products, and scent finder
- Product galleries, fragrance profiles, care guidance, gift merchandising, and UI-only checkout
- Privacy, Terms, Refund, Shipping, Contact, Care, and guide pages
- Metadata, Product JSON-LD, sitemap, robots, loading skeletons, and local images

## Included
Source code, editable TypeScript content files, local artwork, `.env.example`, `LICENSE.md`, `LAUNCH-CHECKLIST.md`, branding guide, and `docs/setup-guide.md`.

## Buyer must customize
Brand details, product facts, pricing, inventory, images, social profiles, contact information, legal policies, payment integration, email forms, analytics, taxes, delivery settings, and production domain.

## Install
```bash
npm install
copy .env.example .env.local
npm run dev
```
Open `http://localhost:3000`.

## Environment
Set `NEXT_PUBLIC_SITE_URL` in `.env.local`. Add only variables required by services the buyer connects. Never commit secrets.

## Production and deployment
```bash
npm run build
npm start
```
Deploy to a Next.js-compatible host such as Vercel. Configure the domain and environment variables in the hosting dashboard.

## Main editing locations
- Products and scent details: `lib/data.ts`
- Brand, navigation, social links, footer: `components/chrome.tsx`
- Homepage: `app/page.tsx`
- Hero banners and order: `data/heroBanners.ts`
- Banner rendering: `components/hero-carousel.tsx`
- Colors and fonts: `tailwind.config.ts`, `app/globals.css`
- Images: `public/images/`
- Legal pages: policy folders under `app/`
- SEO: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`

## License summary
One purchase permits one personal or commercial website. Original source files may not be resold, redistributed, shared, repackaged, or given away. Read `LICENSE.md` for the complete license.

## Support
Reasonable installation and original-template usage questions are supported. Custom development, hosting administration, content entry, and third-party integrations are not included.

## Important disclaimer
Checkout and forms require buyer integrations. The buyer must use their own legal, business, payment, fulfillment, tax, product-safety, and contact details before launch.

See `docs/setup-guide.md` and `LAUNCH-CHECKLIST.md` before selling or deploying.
