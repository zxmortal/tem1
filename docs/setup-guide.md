# Embernote Buyer Setup Guide

## What you receive
- Next.js template files and complete source code
- Editable product, banner, brand, and policy content
- Local starter images
- Safe `.env.example`
- `LICENSE.md`, launch checklist, branding guide, and this setup guide

## Required tools
- VS Code or another code editor
- Current Node.js LTS and npm; pnpm is optional
- Git, optional
- Next.js-compatible hosting such as Vercel
- Payment and email provider accounts only when enabling those features
- A database account only if replacing static product data with a backend

## Setup steps
1. Download and unzip the template.
2. Open the folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Set `NEXT_PUBLIC_SITE_URL` and any buyer-added service variables.
6. Replace logos and images in `public/images/`.
7. Edit brand details in `components/chrome.tsx` and metadata in `app/layout.tsx`.
8. Edit products in `lib/data.ts`.
9. Review every policy under `app/` with an appropriate professional.
10. Run `npm run dev`, then visit `http://localhost:3000`.
11. Run `npm run build` before deployment.
12. Deploy, configure environment variables, and connect the production domain.

## Customization map
- Brand name and tagline: `components/chrome.tsx`, `app/layout.tsx`, `app/about/page.tsx`
- Logo: replace the text wordmark in `components/chrome.tsx` with an accessible image
- Colors and fonts: `tailwind.config.ts`, `app/globals.css`
- Homepage banners: overwrite files in `public/images/banners/`
- Banner order and alt text: `data/heroBanners.ts`
- Product names, prices, descriptions, scent data: `lib/data.ts`
- Product images: `public/images/product-*.png` and image paths in `lib/data.ts`
- Social links and footer: `components/chrome.tsx`
- Contact email: `app/contact/page.tsx` and all policy pages
- Legal details: `app/privacy-policy`, `app/terms-and-conditions`, `app/refund-policy`, `app/shipping-policy`

## Screenshot placeholders
Replace these screenshot files with your own screenshots before selling the template.

![Homepage setup screenshot](./screenshots/homepage-setup.png)
![Config file screenshot](./screenshots/config-file.png)
![Environment variables screenshot](./screenshots/env-setup.png)
![Deployment screenshot](./screenshots/deployment.png)

The referenced screenshots are intentionally not included until the seller captures the final branded interface.
