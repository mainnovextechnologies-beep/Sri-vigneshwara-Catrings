# Sri Vigneswara Catering — mobile-first React + Vite SPA

## Start locally (Node.js 20+)

```sh
npm install
npm run dev
```
Open the local URL printed by Vite. Demo mode is enabled by default. All 26 supplied photos, all three original PDFs (81 pages), cover images, and high-resolution menu page images are included. The custom image-based menu viewer is deliberately used instead of PDF.js to avoid mobile PDF rendering/worker issues; the unmodified PDFs can be downloaded. The interface uses custom responsive CSS rather than Tailwind, and CSS animation rather than Framer Motion.

## Build and preview

```sh
npm run build
npm run preview
```
The build generates client assets with Vite, creates a temporary SSR bundle, prerenders the React homepage to static HTML and injects metadata, LocalBusiness subtype JSON-LD, canonical and sitemap/robots files. Deploy **dist/** only. The single homepage is the only canonical URL; hash anchors are not sitemap URLs. Demo builds intentionally have a noindex meta tag and empty sitemap. Do not block crawlers in robots.txt if you want them to see noindex. Demo is not access control; use password protection if private.

## Go live

Copy `.env.example` to `.env` and set `VITE_DEMO_MODE=false` and `VITE_SITE_URL=https://YOUR-REAL-DOMAIN` (replace with the actual HTTPS origin). Add the exact Google Maps reviews/listing share URL to `VITE_GOOGLE_REVIEWS_URL` and the actual Maps embed URL to `VITE_GOOGLE_MAPS_EMBED_URL`. Until then, links use a Google Maps business-search fallback, which may require the visitor to select the listing and Reviews tab. Verify the overall rating, review count and open hours with the owner; set `VITE_GOOGLE_RATING` only if verified. Confirm listed services and permissions for images/review summaries before launch. The header uses the original brand mark cropped from the Grand Catering catalogue. Replace it with the official transparent logo if available. Build again; the sitemap will include the real homepage URL and metadata becomes indexable. Submit `/sitemap.xml` in Google Search Console and link the official site from Google Business Profile. No guarantee of search rank or indexing.

Reviews are three five-star summaries from the provided screenshot, not a live feed or invented quotes. No overall star average is inferred. The local business schema deliberately omits aggregateRating. The customer must manually send the prepared WhatsApp message in live mode. Demo form data stays in the page only; no server, database, analytics, or persistence.

## Verification limitations

The creation environment cannot reach npm registry. Dependencies were not installed, so the Vite build and browser tests could not be run here. Source syntax and asset references should be checked by running `npm install`, `npm run build`, and `npm run preview` locally. Test at 320, 390, 768 and 1440 px, all menu pages, modal dismissals, gallery, form, external reviews, and demo/live settings before deployment.

## Developer branding update
The footer includes the supplied MA monogram and “Developed by MA Innovex Technologies” credit, without an unverified agency website link. The original event brochure is displayed in the Services section, cropped to exclude the phone screenshot UI, with accessible text listing the eight occasions. Thread ceremony and reunion party are also available in the enquiry form. Existing catering branding, menus, gallery, demo contact protection and SEO remain intact.
