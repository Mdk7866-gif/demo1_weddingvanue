# demo1 — wedding venue demo

Fictional one-venue demo: **Chandni Lawn**, Chandwaji, Jaipur. The site opens on the gallery. Not a real venue.

## Live website

[https://demo1-weddingvanue.vercel.app](https://demo1-weddingvanue.vercel.app)

Production was deployed with the Vercel CLI. GitHub auto-deploy is not connected yet: the Vercel GitHub app is not installed on this account, so a push does not deploy by itself.

Local path: `~/projects/demo_websites/wedding_vanue`  
GitHub: [Mdk7866-gif/demo1_weddingvanue](https://github.com/Mdk7866-gif/demo1_weddingvanue) (public)

Address, tariffs, reviews, and social links are demo placeholders. Do not treat them as a real booking office. Phone on the site is the project default, **8511274216**.

## Current state

- Next.js 16.5.1, React 19.3.1, Tailwind 4.3.3, TypeScript, App Router, `src/`. `/` redirects to `/gallery`.
- Nav is only Gallery, Facilities, Pricing, and About. On mobile those links sit behind a hamburger labeled **Menu**, which switches to **Close** while open. Desktop shows the links directly. No WhatsApp or phone in the navbar. The fixed contact icons match the mehendi demo: [Interior Design magazine on Instagram](https://www.instagram.com/interiordesignmag) at bottom left, WhatsApp and Call at bottom right. Footer still has the phone, map, and placeholder social links.
- One venue only: Chandni Lawn. Old multi-space routes were removed.
- Gallery filters: Exterior, Interior, Functions, Dining, Stay. 44 photographs plus a founder portrait on About. Every photograph in `public/images/venue/` is WebP. SVG icons in `public/` stay SVG. Raw sources stay in gitignored `work/image-sources/`.
- Those 45 WebP files were reduced by 60.0–60.4% from the previous committed versions (6,777,502 bytes to 2,702,070 bytes, about 60.1% overall). Aspect ratios are unchanged. Quality stayed at 40 or above.
- Photo frames show a moving shimmer and spinner until the file is ready, including images that finished loading before the page attached its listener. That was hiding the first exterior photographs.
- Facilities numbers follow common Indian venue checks: in-house parking with valet, generator sized for AC, washrooms, bridal room, rain walkway, stay rooms. Pricing is an indicative band for this one lawn, GST extra.
- About is a fictional history of founder Harishankar Shekhawat. Marked as a demo.

## Setup

```bash
cd ~/projects/demo_websites/wedding_vanue
npm install
npm run dev
```

Run these commands in this folder. There is no nested `demo1` app directory; `package.json` is here.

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
- Every page gets fixed Instagram, WhatsApp, and Call icons via `src/components/FloatingContact.tsx`, mounted from the shared layout. Default phone: **8511274216**, unless a project number is given. Call uses `tel:`. WhatsApp uses a chat URL with country code and a URL-encoded prefilled message. Keep number and message in one config source. Accessible labels, recognizable inline SVGs, safe `target`/`rel` on WhatsApp, and positions that respect safe areas and do not cover content.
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
src/app/gallery/          default gallery with filters
src/app/facilities/       parking, power, washrooms, stay
src/app/pricing/          one-lawn tariff band
src/app/about/            founder and history
src/lib/gallery.ts        photograph list
public/images/venue/      45 WebP photographs
```

## Completed work

- Initialized the app and pushed `demo1_weddingvanue`.
- Rebuilt the demo as a single venue, Chandni Lawn, with Gallery as the home page.
- Removed navbar WhatsApp and phone. Mobile nav is a hamburger labeled Menu / Close. Generated 45 WebP photographs, including the founder portrait.
- README updates stay in the main session. The 60% WebP cut is measured and recorded here, not left to a delegated agent.
- The app root is `~/projects/demo_websites/wedding_vanue`. `npm run dev` must be run there, not in the parent `demo_websites` folder.
