"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { destinations, type Destination } from "@/lib/data";
import { DestinationCard } from "./DestinationCard";
import { useEnquiry } from "./Providers";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const featured = destinations.filter((destination) => destination.featured);
const others = destinations.filter((destination) => !destination.featured);

export function DestinationsSection() {
  const { startEnquiry } = useEnquiry();

  function book(destination: Destination) {
    startEnquiry({
      destination: destination.name,
      interest: `Journey to ${destination.name}`,
    });
  }

  function renderCard(destination: Destination, index: number, columns: number) {
    return (
      <Reveal delay={(index % columns) * 0.08}>
        <DestinationCard
          destination={destination}
          onBook={() => book(destination)}
        />
      </Reveal>
    );
  }

  return (
    <section id="destinations" className="section-y bg-white">
      <div className="shell">
        <SectionHeading
          title="Popular Destinations"
          description="Routes our chauffeurs know by heart, from a morning in the hills to a long run down the coast."
        />

        {/* Large cards alternate 7/5 and 5/7 so each row fills the grid. */}
        <ul className="grid gap-4 lg:grid-cols-2 lg:gap-5 xl:grid-cols-12">
          {featured.map((destination, index) => (
            <li
              key={destination.id}
              className={index % 4 === 0 || index % 4 === 3 ? "xl:col-span-7" : "xl:col-span-5"}
            >
              {renderCard(destination, index, 2)}
            </li>
          ))}
        </ul>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-4 lg:gap-5">
          <ul className="contents">
            {others.map((destination, index) => (
              <li key={destination.id}>{renderCard(destination, index, 4)}</li>
            ))}
          </ul>
          <Reveal className="sm:col-span-2">
            <div className="flex h-full flex-col items-start justify-center rounded-3xl bg-midnight p-7 text-white sm:p-10 xl:p-12">
              <h3 className="font-display text-2xl leading-tight xl:text-[1.75rem]">
                Every destination, side by side
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/80">
                Compare distance, drive time and suggested stay for all {destinations.length} on one
                page, and open any of them for the full guide.
              </p>
              <Link href="/destinations" className="btn btn-gold mt-6">
                View All Destinations
                <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
