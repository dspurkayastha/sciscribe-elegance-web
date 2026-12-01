# SciScribe website

Next.js 16 App Router, React 19, TypeScript, plain CSS (`src/app/globals.css`). No UI library.

- Company, legal and tracking IDs: `src/lib/site.ts` (registered office address must be the full address before launch, Companies Rules 2014 r.26).
- Every price: `src/lib/pricing.ts` (prices exclude GST).
- Subjects and their pages: `src/lib/subjects.ts`, images in `public/img/`.
- Forms write to Firebase (`src/lib/firebase.ts`): `contacts` and `feedback` collections, uploads to `contact_uploads/` (write-only rules, so the doc stores the file path).
- Tracking: Consent Mode v2 default + Google tag GTM-P3QJ323C (Ads) + GA4 in `src/app/layout.tsx`; `generate_lead` fires on enquiry success, then `/thank-you`.
- Search indexing is off unless `NEXT_PUBLIC_SITE_ENV=production` at build time.
- `public/service-worker.js` only removes the old site's service worker.

Commands: `npm run dev`, `npm run build`, `npm run typecheck`.
