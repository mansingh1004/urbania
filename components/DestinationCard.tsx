import { ArrowRight, Clock3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/lib/data";

interface DestinationCardProps {
  destination: Destination;
  onBook: () => void;
}

/**
 * The booking button is stretched over the whole card, so clicking anywhere on
 * a destination starts an enquiry. The link to the full
 * description sits above that layer.
 */
export function DestinationCard({ destination, onBook }: DestinationCardProps) {
  const { name, description, photo, featured, driveTime, from } = destination;

  return (
    <div
      className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-royal text-white ${
        featured ? "h-[27rem] lg:h-[31rem]" : "h-[21rem] sm:h-[26rem]"
      }`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        placeholder="blur"
        sizes={
          featured
            ? "(max-width: 640px) 170vw, (max-width: 1024px) 100vw, 800px"
            : "(max-width: 640px) 130vw, (max-width: 1024px) 80vw, 640px"
        }
        className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${
          featured
            ? "bg-[linear-gradient(to_top,rgb(7_24_39/0.95),rgb(7_24_39/0.8)_48%,transparent_88%)] sm:bg-[linear-gradient(to_top,rgb(7_24_39/0.95),rgb(7_24_39/0.74)_38%,transparent_76%)]"
            : "bg-[linear-gradient(to_top,rgb(7_24_39/0.96),rgb(7_24_39/0.78)_42%,transparent_78%)]"
        }`}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-gold/0 transition-shadow duration-500 group-hover:ring-gold/80"
      />

      {/* isolate, not relative: the stretched button must size to the card. */}
      <div className={`isolate ${featured ? "p-6 sm:p-8" : "p-6 sm:p-5 xl:p-6"}`}>
        <h3
          className={`font-display leading-tight ${
            featured ? "text-[1.75rem] xl:text-[2rem]" : "text-2xl lg:text-xl xl:text-2xl"
          }`}
        >
          {name}
        </h3>
        <p
          className={`mt-2 text-white/85 ${
            featured ? "max-w-md leading-relaxed" : "leading-snug"
          }`}
        >
          {description}
        </p>
        {featured && (
          <p className="mt-3 flex items-center gap-2 text-[0.9375rem] font-medium text-gold">
            <Clock3 className="size-4" strokeWidth={1.75} aria-hidden="true" />
            About {driveTime} from {from}
          </p>
        )}

        <div
          className={
            featured
              ? "mt-5 flex flex-wrap gap-3"
              : "mt-4 flex flex-wrap items-center gap-x-5 sm:flex-col sm:items-stretch sm:gap-1"
          }
        >
          <button
            type="button"
            onClick={onBook}
            aria-label={`Book Your Ride to ${name}`}
            className={`btn after:absolute after:inset-0 active:transform-none ${
              featured
                ? "btn-gold"
                : "btn-ghost max-sm:px-5 hover:border-gold hover:bg-gold hover:text-midnight"
            }`}
          >
            Book Your Ride
          </button>
          <Link
            href={`/destinations/${destination.id}`}
            aria-label={`Explore Destination: ${name}`}
            className={`relative z-10 ${
              featured
                ? "btn btn-ghost"
                : "inline-flex min-h-11 items-center justify-center whitespace-nowrap text-[0.9375rem] font-semibold underline decoration-gold underline-offset-[6px] transition-colors hover:text-gold"
            }`}
          >
            Explore Destination
            {featured && <ArrowRight className="btn-arrow size-4" aria-hidden="true" />}
          </Link>
        </div>
      </div>
    </div>
  );
}
