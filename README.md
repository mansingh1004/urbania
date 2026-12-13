# Urbania and Bus Luxury

Frontend for a premium Force Urbania and luxury bus rental business. Built with Next.js (App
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
2. **Social links.** Instagram, Facebook, YouTube and LinkedIn in `lib/site.ts` are
   placeholders. Phone, WhatsApp, email and address in the same file are real.
3. **Demonstration content.** Fares, luggage figures, distances and testimonials in
   `lib/data.ts`, and distances in `lib/routes.ts`, are samples. Replace them with real
   ones. Each vehicle has AC and Non-AC `rates`, and `sampleTripKm` sets the trip length
   behind the card totals.
4. **Nepal trips.** The Nepal guide and the Gorakhpur to Kathmandu route mention ID and
   vehicle permits. Confirm the wording matches how you run cross-border journeys, and
   check the accepted ID rules with the Indian Embassy in Kathmandu.
5. **Service promises.** `lib/vehicleGuides.ts` and `lib/serviceGuides.ts` describe waiting
   time, permits, pets, child seats, monthly hire and similar. Check that each one matches
   what you offer.
6. **Dated facts.** Some guide text was true in December 2026 and will age. Search
   `lib/guides.ts` and `lib/routes.ts` for "2027": the Trimbakeshwar temple closure
   (until 31 January 2027) and the Nashik Kumbh bathing dates.
7. **Legal pages.** `/privacy` and `/terms` hold starter text that needs review.
8. **Photo credits.** `/credits` is required by the Creative Commons licences for as
   long as the matching photos are in use.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/` | Routes, root layout, page transition, global styles and colour tokens |
| `components/` | Homepage sections, navbar and footer |
| `components/ui/` | Shared pieces: reveal, modal, seat plan, logo, icons |
| `components/Providers.tsx` | State shared by every "Book" button and the enquiry form |
| `lib/data.ts` | Fleet, services, destinations, gallery, testimonials, FAQ. `featured: true` makes a destination a large card |
| `lib/guides.ts` | Full text of each destination page: overview, places, day plans, tips, season, FAQ |
| `lib/routes.ts` | Full text of each route page. `popular: true` also lists it on the homepage, in the menu and in vehicle fares |
| `lib/vehicleGuides.ts` | Full text of each vehicle page: seating, luggage, trips, tips, FAQ |
| `lib/serviceGuides.ts` | Full text of each service page: what is included, steps, tips, suggested vehicles and routes, FAQ |
| `lib/menus.ts` | Navbar dropdowns, built from the lists above |

## Detail pages

`/destinations/[id]`, `/routes/[id]`, `/vehicles/[id]` and `/services/[id]` are built from the
files above, so adding an entry adds a page and a menu item. A new destination, vehicle or
service needs an entry in `lib/data.ts` and in its guide file; TypeScript reports an error if
one is missing. Fares on these pages are distance × the rates in `lib/data.ts`.
