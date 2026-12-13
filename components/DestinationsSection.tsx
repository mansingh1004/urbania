"use client";

import { ArrowRight, CalendarDays, Clock3, MapPin, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { destinations, type Destination } from "@/lib/data";
import { DestinationCard } from "./DestinationCard";
import { useEnquiry } from "./Providers";
import { Modal } from "./ui/Modal";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const featured = destinations.filter((destination) => destination.featured);
const others = destinations.filter((destination) => !destination.featured);

export function DestinationsSection() {
  const { startEnquiry } = useEnquiry();
  const [selected, setSelected] = useState<Destination | null>(null);

  function book(destination: Destination) {
    setSelected(null);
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
          onExplore={() => setSelected(destination)}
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
              <h3 className="font-display text-3xl leading-tight xl:text-4xl">
                Every route, side by side
              </h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/80">
                Compare distance, drive time and suggested stay for all {destinations.length}{" "}
                destinations on one page.
              </p>
              <Link href="/destinations" className="btn btn-gold mt-8">
                View All Destinations
                <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {selected && (
        <Modal label={`Journey to ${selected.name}`} onClose={() => setSelected(null)}>
          <DestinationDetails destination={selected} onBook={() => book(selected)} />
        </Modal>
      )}
    </section>
  );
}

interface DestinationDetailsProps {
  destination: Destination;
  onBook: () => void;
}

function DestinationDetails({ destination, onBook }: DestinationDetailsProps) {
  return (
    <div className="grid lg:grid-cols-2">
      <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[34rem]">
        <Image
          src={destination.photo.src}
          alt={destination.photo.alt}
          fill
          placeholder="blur"
          sizes="(max-width: 1024px) 100vw, 1000px"
          className="object-cover"
        />
      </div>
      <div className="p-6 sm:p-9">
        <h2 className="pr-12 font-display text-4xl leading-tight text-midnight">
          {destination.name}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-charcoal/85">{destination.details}</p>

        <dl className="mt-7 divide-y divide-midnight/10 border-y border-midnight/10">
          <Fact icon={MapPin} term={`From ${destination.from}`}>
            about {destination.distanceKm} km
          </Fact>
          <Fact icon={Clock3} term="Drive time">
            about {destination.driveTime}
          </Fact>
          <Fact icon={CalendarDays} term="Suggested stay">
            {destination.suggestedStay}
          </Fact>
        </dl>

        <h3 className="mt-7 font-semibold text-midnight">Stops worth making</h3>
        <ul className="mt-3 space-y-2 text-charcoal/85">
          {destination.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-5 bg-gold" />
              {highlight}
            </li>
          ))}
        </ul>

        <button type="button" onClick={onBook} className="btn btn-gold mt-8 w-full">
          Book Your Ride
        </button>
      </div>
    </div>
  );
}

interface FactProps {
  icon: LucideIcon;
  term: string;
  children: ReactNode;
}

function Fact({ icon: Icon, term, children }: FactProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <dt className="flex items-center gap-3 text-charcoal/80">
        <Icon className="size-5 text-midnight" strokeWidth={1.5} aria-hidden="true" />
        {term}
      </dt>
      <dd className="text-right font-semibold text-midnight">{children}</dd>
    </div>
  );
}
