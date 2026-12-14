# The Royalens Suites & Service Apartments — Project Standards

- **Build Command (Windows):** Because the workspace path contains `&`, `npm run build` fails in `cmd.exe`. Always run `node node_modules/next/dist/bin/next build` directly.
- **Design System:**
  - Palette: Deep Espresso (`#1C1A17`), Warm Terracotta (`#A8653E`), Warm Alabaster (`#FAF7F2`), Soft Cream (`#F2ECE4`).
  - Fonts: `DM Sans` (headings) + `Manrope` (body).
- **Contact Details:**
  - Phone: `+91 9773990051`
  - WhatsApp: `https://wa.me/919910391900`
  - Email: `theroyalenssuites@gmail.com`
- **Deployment:** Static export (`out/`) deployed to Vercel scope `daffodil-hotel` (`https://www.theroyalens.in`) via `npx vercel deploy out --prod --yes`.
