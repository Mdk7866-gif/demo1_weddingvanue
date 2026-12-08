# demo1 — wedding venue demo

Fictional Jaipur wedding-estate demo, Aamari Kothi in Chandwaji. Built for mobile-first browsing: spaces, functions, stay, catering rules, indicative tariffs, and a WhatsApp visit flow. Not a real venue.

Local path: `~/projects/demo_websites/wedding_vanue/demo1`  
GitHub: [Mdk7866-gif/demo1_weddingvanue](https://github.com/Mdk7866-gif/demo1_weddingvanue) (public)

Address, tariffs, reviews, and social links are demo placeholders. Do not treat them as a real booking office. Phone on the site is the project default, **8511274216**.

## Current state

- Next.js 16.5.1, React 19.3.1, Tailwind 4.3.3, TypeScript, ESLint, App Router, `src/`. Cache Components are on. No Vercel deploy.
- Venue copy and config: `src/lib/site.ts`, `src/lib/content.ts`.
- Pages: home, `/venues` and `/venues/[slug]`, `/weddings`, `/gallery`, `/stay`, `/catering`, `/pricing`, `/visit`, `/faqs`, `/policies`, `/about`, `/contact`.
- Shared chrome: `Navbar` (Menu / Close), `Footer`, floating Call and WhatsApp buttons, SVG wordmark.
- Photos are generated AI images in `public/images/venue/` as WebP. Originals stay in gitignored `work/image-sources/`. Busy frames (hero, baraat, estate approach, parking) landed around 63–72% smaller than the source at WebP quality 58; simpler frames reached about 75–79%. Pushing those busy frames to 75% softened them, so quality was kept.
- Enquiry form opens WhatsApp. It does not book a date.

## Setup

```bash
cd ~/projects/demo_websites/wedding_vanue/demo1
npm install
npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm run start`, `npm run lint`.

Requires Node.js 20.9+. This machine is a 2023 ASUS TUF (Windows 11, 16 GB RAM, 4 GB VRAM) used through WSL, WezTerm, Herd, and Pi. Keep the toolchain light.

## Stack and layout

- Next.js, TypeScript, Tailwind CSS, App Router. Source in `src/`.
- Routes in `src/app/`. Reusable UI in `src/components/` (group by area on larger sites).
- Frontend-first. Add Next.js server features only for a clear need (secure server logic, persistence, API integrations).
- Prefer static rendering. Server components by default; client components only for browser state or event handlers.
- Do not use the no-mistakes skill, hooks, or safe-push workflow unless explicitly asked. If that setup appears, leave it untouched.

## Standing site rules

These apply when the venue site is built. Newest explicit instruction wins; update this README when a preference changes.

### Performance and images

- Fast load is a requirement: less JS, fewer requests, no blocking third-party scripts, no unnecessary animation.
- Do not use Vercel Image Optimization or Next.js server image transforms unless explicitly allowed. Serve pre-optimized static images. Use a plain `<img>` or `next/image` with `unoptimized`, plus dimensions or aspect ratio to avoid layout shift. Lazy-load below-the-fold media; prioritize the main above-the-fold image.
- Raster files in `public/` must be WebP, resized for display, targeting at least 75% smaller than the source. If quality would suffer, use the smallest good file and note the actual reduction. Do not leave unprocessed raster originals in `public/`. Keep SVG logos as SVG.
- Store images in named folders such as `public/images/venue/`, with descriptive filenames. Show a lightweight loading state in the reserved media area and a clear fallback on failure. Video needs a poster and a loading state.
- Reference screenshots are not site assets. Inspect them, and do not put them in `public/`.

### Shared chrome, contact, and social

- Shared nav and footer: `src/components/Navbar.tsx` and `src/components/Footer.tsx`.
- Mobile nav: accessible hamburger, keyboard support, visible **Menu** label that becomes **Close** while open.
- Until a logo is supplied, use a simple provisional wordmark. Create a custom SVG logo in `src/components/` only when asked.
- Every page gets a fixed WhatsApp button and a fixed call button, mounted from the shared layout. Default phone: **8511274216**, unless a project number is given. Call uses `tel:`. WhatsApp uses a chat URL with country code and a URL-encoded prefilled message. Keep number and message in one config source. Accessible labels, recognizable inline SVGs, safe `target`/`rel` on WhatsApp, and positions that respect safe areas and do not cover content.
- Footer: business identity, navigation, LinkedIn, Facebook, Instagram, and a Google Maps link. Destinations live in the same config. Use real URLs only when provided; otherwise clearly marked placeholders. Do not invent handles or an address.
- Platform icons: `src/components/social_media_icon/`, inline SVG, familiar marks and colors, accessible labels.

### Design, routing, and content

- Business type for this project: **wedding venue**. Guide structure, visuals, and calls to action from that once requirements exist. Other common types (interior/kitchen designers, home builders, clinics, photographers) are background only.
- Sections, cards, and galleries must be visually separate (spacing, headings, backgrounds, or borders) without decoration that fights the content.
- Portfolio-style lists and detail pages should feel like different destinations, with a way back to the list. Use dynamic routes only for repeating content (slug or id).
- Mobile-first and fully responsive. No horizontal overflow. Touch-friendly controls.
- SEO metadata only when asked.
- Collect remote images only when asked. Save them under `public/`, convert rasters to optimized WebP, and stop hotlinking. If a source cannot be fetched, say so.

### README, GitHub, and deploy

- This README is the only project context file. Do not add a separate context markdown file. Update it at the end of each website task with what changed and the current state.
- Commit and push completed website tasks to the connected GitHub repo without asking again. Stage only task files. Never commit secrets, `.env*`, `node_modules`, or build output.
- Create or connect a GitHub repo only when asked. New repos are public unless asked to be private.
- Deploy to Vercel only when asked. After a production deploy, put the live URL under a **Live website** heading near the top of this file. Do not record secret values.

## Directory

```text
src/app/                 routes
src/components/          navbar, footer, media, visit form, logo
src/components/social_media_icon/
src/lib/site.ts          phone, WhatsApp message, placeholder links
src/lib/content.ts       spaces, tariffs, gallery, FAQs
public/images/venue/     optimized WebP photos
```

## Completed work

- Initialized the Next.js app and pushed the public repo `demo1_weddingvanue`.
- Built the Aamari Kothi demo from the India venue research: space cards, policy chips, indicative GST-extra tariffs, and sticky Call / WhatsApp.
- Generated and placed the venue photographs, then verified `next build`.
