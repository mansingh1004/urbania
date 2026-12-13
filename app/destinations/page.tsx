import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookDestinationLink } from "@/components/BookDestinationLink";
import { ArticlePage } from "@/components/ui/ArticlePage";
import { destinations } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Destinations",
  description: `Compare distance, drive time and suggested stay for all ${destinations.length} ${site.name} destinations.`,
};

export default function DestinationsPage() {
  return (
    <ArticlePage
      title="All Destinations"
      intro={`Compare all ${destinations.length} places, then open one for the sights, day plans, best season and fares. Distances and drive times are approximate.`}
    >
      <ul className="divide-y divide-midnight/10 border-y border-midnight/10">
        {destinations.map((destination) => (
          <li
            key={destination.id}
            className="grid grid-cols-[6.5rem_1fr] items-center gap-x-5 gap-y-4 py-6 sm:grid-cols-[9rem_1fr_auto] lg:grid-cols-[11rem_1.5fr_1fr_0.75fr_auto] lg:gap-x-10"
          >
            <Image
              src={destination.photo.src}
              alt=""
              placeholder="blur"
              sizes="(max-width: 1024px) 220px, 280px"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div className="min-w-0">
              <h2 className="font-display text-2xl leading-tight text-midnight lg:text-[1.75rem]">
                <Link
                  href={`/destinations/${destination.id}`}
                  className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-gold"
                >
                  {destination.name}
                </Link>
              </h2>
              <p className="mt-1.5 leading-snug text-charcoal/80">{destination.description}</p>
              <Link
                href={`/destinations/${destination.id}`}
                aria-label={`Full details of ${destination.name}`}
                className="mt-1 inline-flex min-h-11 items-center font-semibold text-midnight underline decoration-gold underline-offset-[6px] hover:decoration-midnight"
              >
                Full Details
              </Link>
            </div>
            <p className="leading-snug text-charcoal/80 max-lg:col-span-2 max-lg:row-start-2 sm:max-lg:col-span-1 sm:max-lg:col-start-2">
              <span className="font-semibold text-midnight">{destination.distanceKm} km</span>{" "}
              from {destination.from}
              <span className="block">About {destination.driveTime}</span>
            </p>
            <p className="leading-snug text-charcoal/80 max-lg:col-span-2 sm:max-lg:col-span-1 sm:max-lg:col-start-2">
              Stay <span className="font-semibold text-midnight">{destination.suggestedStay}</span>
            </p>
            <div className="max-sm:col-span-2 max-sm:*:w-full sm:max-lg:col-start-3 sm:max-lg:row-span-3 sm:max-lg:row-start-1">
              <BookDestinationLink destination={destination.name} />
            </div>
          </li>
        ))}
      </ul>
    </ArticlePage>
  );
}
