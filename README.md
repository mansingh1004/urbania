# Urbania Luxury Travels

Frontend for a premium Force Urbania rental business. Built with Next.js (App
Router), TypeScript, Tailwind CSS, Framer Motion and Lucide. There is no backend:
forms validate and respond in the browser only.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Before launch

1. **Vehicle photos.** The vans and buses shown are licensed stand-ins (comparable models),
   because no freely licensed Force Urbania photos were available. Put your own
   photos in `public/images` under the same file names, or change the paths in
   `lib/images.ts`. Update the alt text in `lib/data.ts` and remove the matching
   entries from `lib/credits.ts`.
2. **Contact details.** Phone, email, address, WhatsApp number and social links in
   `lib/site.ts` are placeholders.
3. **Demonstration content.** Fares, luggage figures, distances and testimonials in
   `lib/data.ts` are samples. Replace them with real ones. Each vehicle has AC and
   Non-AC `rates`, and `sampleTripKm` sets the trip length behind the card totals.
4. **Nepal trips.** The Nepal entry mentions ID and vehicle permits. Confirm the wording
   matches how you run cross-border journeys.
5. **Legal pages.** `/privacy` and `/terms` hold starter text that needs review.
6. **Photo credits.** `/credits` is required by the Creative Commons licences for as
   long as the matching photos are in use.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/` | Routes, root layout, page transition, global styles and colour tokens |
| `components/` | Homepage sections, navbar and footer |
| `components/ui/` | Shared pieces: reveal, modal, seat plan, logo, icons |
| `components/Providers.tsx` | State shared by every "Book" button and the enquiry form |
| `lib/data.ts` | Fleet, services, destinations, gallery, testimonials, FAQ. `featured: true` makes a destination a large card |
