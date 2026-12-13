"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { formatRupees, sampleTripKm, type Vehicle } from "@/lib/data";

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails: () => void;
  onBook: (cabin: string) => void;
}

const cabins = [
  { key: "ac", label: "AC" },
  { key: "nonAc", label: "Non-AC" },
] as const;

/** Only the essentials. Everything else lives in the details dialog. */
export function VehicleCard({ vehicle, onViewDetails, onBook }: VehicleCardProps) {
  const [cabin, setCabin] = useState<(typeof cabins)[number]>(cabins[0]);
  const rate = vehicle.rates[cabin.key];

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-shadow duration-500 hover:shadow-lift"
    >
      <div className="relative aspect-[2/1] overflow-hidden bg-royal">
        <Image
          src={vehicle.photo.src}
          alt={vehicle.photo.alt}
          fill
          placeholder="blur"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 340px"
          className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 pt-4">
        <h3 className="font-display text-[1.375rem] leading-tight text-midnight">{vehicle.name}</h3>

        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="flex items-center gap-2 whitespace-nowrap text-[0.9375rem] font-medium text-midnight">
            <Users className="size-[1.125rem] shrink-0" strokeWidth={1.6} aria-hidden="true" />
            {vehicle.seats} passengers
          </p>
          <fieldset className="flex rounded-full bg-ivory p-0.5">
            <legend className="sr-only">Air conditioning for the {vehicle.name}</legend>
            {cabins.map((option) => (
              <label key={option.key} className="relative cursor-pointer">
                <input
                  type="radio"
                  name={`cabin-${vehicle.id}`}
                  checked={cabin.key === option.key}
                  onChange={() => setCabin(option)}
                  className="peer sr-only"
                />
                <span className="block whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.8125rem] font-semibold leading-5 text-charcoal transition-colors peer-checked:bg-midnight peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                  {option.label}
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        <dl className="mt-3 flex items-end justify-between gap-3 border-t border-midnight/10 pt-3">
          <div>
            <dt className="text-[0.8125rem] text-charcoal/75">Per km</dt>
            <dd className="text-lg font-semibold leading-tight text-midnight">
              {formatRupees(rate)}
            </dd>
          </div>
          <div className="text-right">
            <dt className="text-[0.8125rem] text-charcoal/75">Total for {sampleTripKm} km</dt>
            <dd className="text-lg font-semibold leading-tight text-midnight">
              {formatRupees(rate * sampleTripKm)}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex gap-2 pt-4">
          <button
            type="button"
            onClick={() => onBook(cabin.label)}
            aria-label={`Book Now: ${vehicle.name}`}
            className="btn btn-gold min-h-11 flex-1 px-3 py-2"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={onViewDetails}
            aria-label={`View Details: ${vehicle.name}`}
            className="btn btn-line min-h-11 flex-1 px-3 py-2"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}
