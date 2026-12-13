"use client";

import { motion } from "framer-motion";
import { Armchair, Luggage, Snowflake, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { formatRupees, sampleTripKm, vehicles, type Vehicle } from "@/lib/data";
import { useEnquiry } from "./Providers";
import { Modal } from "./ui/Modal";
import { Reveal } from "./ui/Reveal";
import { SeatPlan } from "./ui/SeatPlan";
import { SectionHeading } from "./ui/SectionHeading";
import { VehicleCard } from "./VehicleCard";

const features = [
  { icon: Snowflake, label: "AC or Non-AC" },
  { icon: Armchair, label: "Pushback seats" },
  { icon: Luggage, label: "Spacious luggage area" },
  { icon: Sparkles, label: "Premium interiors" },
];

const urbanias = vehicles.filter((vehicle) => vehicle.category === "urbania");
const buses = vehicles.filter((vehicle) => vehicle.category === "bus");

export function FleetSection() {
  const { startEnquiry } = useEnquiry();
  const [selected, setSelected] = useState<Vehicle | null>(null);

  function book(interest: string) {
    setSelected(null);
    startEnquiry({ interest });
  }

  function renderCard(vehicle: Vehicle, index: number) {
    return (
      <Reveal key={vehicle.id} delay={index * 0.08}>
        <VehicleCard
          vehicle={vehicle}
          onViewDetails={() => setSelected(vehicle)}
          onBook={(cabin) => book(`${vehicle.name}, ${cabin}`)}
        />
      </Reveal>
    );
  }

  return (
    <section id="fleet" className="section-y">
      <div className="shell">
        <SectionHeading
          title="Choose Your Perfect Ride"
          description="From a 9 seater Urbania to a 55 seater luxury bus. Pick the size that fits your group and we will look after the rest."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {urbanias.map(renderCard)}
          {/* Fills the first cell of the bus row, so both rows stay aligned. */}
          <Reveal className="flex flex-col justify-center max-sm:pt-8 sm:pr-4">
            <h3 className="font-display text-3xl leading-tight text-midnight">Luxury Buses</h3>
            <p className="mt-3 leading-relaxed text-charcoal/80">
              For bigger groups: 35, 45 and 55 seater coaches with room for everyone and
              their luggage.
            </p>
          </Reveal>
          {buses.map(renderCard)}
        </div>

        <p className="mt-8 max-w-2xl text-[0.9375rem] leading-relaxed text-charcoal/75">
          Photographs are representative and may show comparable vehicles. Seating
          plans are indicative. Fares are samples, with totals worked out for a{" "}
          {sampleTripKm} km trip. We confirm your exact vehicle, layout and price before
          you book.
        </p>
      </div>

      {selected && (
        <Modal variant="compact" label={`${selected.name} details`} onClose={() => setSelected(null)}>
          <VehicleDetails vehicle={selected} onBook={() => book(selected.name)} />
        </Modal>
      )}
    </section>
  );
}

interface VehicleDetailsProps {
  vehicle: Vehicle;
  onBook: () => void;
}

function VehicleDetails({ vehicle, onBook }: VehicleDetailsProps) {
  const photos = [vehicle.photo, ...vehicle.interiors];
  const [active, setActive] = useState(0);
  const photo = photos[active];

  return (
    <div className="grid md:grid-cols-[20.5rem_1fr]">
      <div className="flex flex-col bg-midnight p-3">
        <div className="relative aspect-[5/2] overflow-hidden rounded-2xl md:aspect-[3/2]">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover"
            />
          </motion.div>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-2 md:flex-1 md:grid-cols-2 md:grid-rows-2">
          {photos.map((thumb, index) => (
            <button
              key={thumb.alt}
              type="button"
              aria-label={`Show photo ${index + 1}: ${thumb.alt}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 md:aspect-auto md:rounded-xl transition-[border-color,opacity] ${
                index === active ? "border-gold" : "border-transparent opacity-65 hover:opacity-100"
              }`}
            >
              <Image src={thumb.src} alt="" fill sizes="180px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 text-[0.9375rem] sm:p-6">
        <h2 className="pr-12 font-display text-2xl leading-tight text-midnight">{vehicle.name}</h2>
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-charcoal/80">
            {vehicle.tagline}, {vehicle.seats} passengers
          </p>
          <SeatPlan layout={vehicle.layout} className="h-12 w-auto shrink-0 text-midnight" />
        </div>
        <p className="mt-3 leading-relaxed text-charcoal/85">{vehicle.description}</p>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 sm:grid sm:grid-cols-2">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5">
              <Icon
                className="size-[1.125rem] shrink-0 text-midnight"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              {label}
            </li>
          ))}
        </ul>

        <dl className="mt-4 divide-y divide-midnight/10 border-y border-midnight/10">
          {[
            ["Luggage", vehicle.luggage],
            ["Ideal for", vehicle.idealFor.join(", ")],
            [
              "Fare per km",
              `${formatRupees(vehicle.rates.ac)} AC, ${formatRupees(vehicle.rates.nonAc)} Non-AC`,
            ],
          ].map(([term, value]) => (
            <div key={term} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2">
              <dt className="text-charcoal/75">{term}</dt>
              <dd className="font-medium text-midnight">{value}</dd>
            </div>
          ))}
        </dl>

        <button type="button" onClick={onBook} className="btn btn-gold mt-5 min-h-11 w-full py-2">
          Book Now
        </button>
      </div>
    </div>
  );
}
