import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatRupees, type Vehicle } from "@/lib/data";

interface VehicleListProps {
  /** `note` is the line under the name: the tagline, or why it suits a service. */
  items: { vehicle: Vehicle; note: string }[];
}

/** Each row is one link to the full description of the vehicle. */
export function VehicleList({ items }: VehicleListProps) {
  return (
    <ul className="border-t border-midnight/15">
      {items.map(({ vehicle, note }) => (
        <li key={vehicle.id} className="border-b border-midnight/15">
          <Link
            href={`/vehicles/${vehicle.id}`}
            className="group grid grid-cols-[6.5rem_1fr] items-center gap-x-5 gap-y-3 py-4 sm:grid-cols-[8.5rem_1fr_auto] lg:grid-cols-[8.5rem_1.6fr_0.7fr_0.7fr_auto] lg:gap-x-8"
          >
            <Image
              src={vehicle.photo.src}
              alt=""
              placeholder="blur"
              sizes="(max-width: 640px) 160px, 220px"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <span className="min-w-0">
              <span className="block font-display text-lg leading-tight text-midnight lg:text-xl">
                {vehicle.name}
              </span>
              <span className="mt-1 block leading-snug text-charcoal/80">{note}</span>
            </span>
            <span className="flex flex-wrap gap-x-5 gap-y-1 text-charcoal/85 max-lg:col-start-2 max-lg:row-start-2 lg:contents">
              <span>
                <span className="font-semibold text-midnight">{vehicle.seats}</span> passengers
              </span>
              <span>
                from{" "}
                <span className="font-semibold text-midnight">
                  {formatRupees(vehicle.rates.nonAc)}
                </span>{" "}
                per km
              </span>
            </span>
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full border border-midnight/20 text-midnight transition-colors duration-300 group-hover:border-gold group-hover:bg-gold max-sm:hidden sm:max-lg:row-span-2 sm:max-lg:row-start-1 sm:max-lg:col-start-3"
            >
              <ArrowRight className="size-[1.125rem]" strokeWidth={1.75} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
