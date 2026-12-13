import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatRupees } from "@/lib/data";
import { startingFare, type Route } from "@/lib/routes";

/** Each row is one link to the full description of the route. */
export function RouteList({ routes }: { routes: Route[] }) {
  return (
    <ul className="border-t border-midnight/15">
      {routes.map((route) => (
        <li key={route.id} className="border-b border-midnight/15">
          <Link
            href={`/routes/${route.id}`}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2.5 py-4 lg:grid-cols-[1.5fr_0.5fr_0.5fr_0.6fr_auto] lg:gap-x-8"
          >
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-x-3 font-display text-xl leading-tight text-midnight lg:text-2xl">
                {route.from}
                <ArrowRight
                  className="size-5 text-[#8a6a22] transition-transform duration-500 ease-luxe group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-label="to"
                />
                {route.to}
              </span>
              <span className="mt-1 block text-charcoal/80">Via {route.via}</span>
            </span>

            <span className="col-span-2 flex flex-wrap gap-x-5 gap-y-1 text-charcoal/85 max-lg:row-start-2 lg:contents">
              <span>
                <span className="font-semibold text-midnight">{route.distanceKm} km</span>
              </span>
              <span>{route.driveTime}</span>
              <span>
                from{" "}
                <span className="font-semibold text-midnight">
                  {formatRupees(startingFare(route.distanceKm))}
                </span>
              </span>
            </span>

            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full border border-midnight/20 text-midnight transition-colors duration-300 group-hover:border-gold group-hover:bg-gold"
            >
              <ArrowRight className="size-[1.125rem]" strokeWidth={1.75} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function FareNote() {
  return (
    <p className="mt-6 max-w-2xl leading-relaxed text-charcoal/80">
      Sample one-way fares for a 9 seater without AC. Tolls, parking, state taxes and driver
      allowance are extra. Distances and times are approximate.
    </p>
  );
}
