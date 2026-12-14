# The Royalens Suites & Service Apartments — Corporate Website

Production-ready, static-exported Next.js (App Router) + TypeScript + Tailwind CSS website for **The Royalens Suites & Service Apartments**, Plot 152, Sector 51, Gurugram.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your keys:
   ```bash
   cp .env.example .env.local
   ```
   - `NEXT_PUBLIC_WEB3FORMS_KEY`: Get a free access key at [web3forms.com](https://web3forms.com) using `theroyalenssuites@gmail.com`.
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Optional Google Analytics 4 ID (leave empty to disable).
   - `NEXT_PUBLIC_META_PIXEL_ID`: Optional Meta Pixel ID (leave empty to disable).
   - `NEXT_PUBLIC_SITE_URL`: Production domain (e.g. `https://theroyalenssuites.com`).
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build static export (`/out` folder):
   ```bash
   npm run build
   ```

## Editing Content

All website copy, navigation, suite details, amenities, location distances, FAQs, and contact details live in a single file:
- `content/site.ts`

Search for `[PHONE_NUMBER]` and `[VERIFY]` in `content/site.ts` to replace placeholders with confirmed values.

## Swapping Images

Placeholder SVGs are located in `public/images/placeholders/`:
- `hero.svg`
- `suite-studio.svg`
- `suite-1bhk.svg`
- `suite-2bhk.svg`
- `living-1.svg`
- `kitchen-1.svg`
- `property-1.svg`
- `neighbourhood-1.svg`

Replace them with your real `.jpg` or `.webp` photos and update the corresponding paths in `content/site.ts`.

## Deployment

- **Vercel:** Connect the GitHub repository, add `NEXT_PUBLIC_WEB3FORMS_KEY` in Environment Variables, and deploy.
- **Hostinger Shared Hosting:** Run `npm run build` and upload the contents **inside** `/out` to `public_html`.
