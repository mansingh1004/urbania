"use client";

import Link from "next/link";
import { useState } from "react";
import { formatRupees } from "@/lib/data";
import { useEnquiry } from "./Providers";

export interface FareRow {
  id: string;
  /** Heading of the row: a vehicle or a route. */
  name: string;
  href: string;
  vehicle: string;
  from: string;
  to: string;
  distanceKm: number;
  rates: { ac: number; nonAc: number };
}

interface FareTableProps {
  /** What differs from row to row. */
  compare: "Vehicle" | "Route";
  caption: string;
  note: string;
  rows: FareRow[];
}

const cabins = [
  { key: "ac", label: "AC" },
  { key: "nonAc", label: "Non-AC" },
] as const;

/** Sample fares: distance multiplied by the rate per km. Rows come from lib/fares.ts. */
export function FareTable({ compare, caption, note, rows }: FareTableProps) {
  const { startEnquiry } = useEnquiry();
  const [cabin, setCabin] = useState<(typeof cabins)[number]>(cabins[0]);
  const secondColumn = compare === "Route" ? "Distance" : "Per km";

  return (
    <div>
      <fieldset className="inline-flex rounded-full bg-midnight/[0.06] p-1">
        <legend className="sr-only">Cabin</legend>
        {cabins.map((option) => (
          <label key={option.key} className="relative cursor-pointer">
            <input
              type="radio"
              name="fare-cabin"
              checked={cabin.key === option.key}
              onChange={() => setCabin(option)}
              className="peer sr-only"
            />
            <span className="block rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold text-charcoal transition-colors peer-checked:bg-midnight peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
              {option.label}
            </span>
          </label>
        ))}
      </fieldset>

      <table className="mt-6 w-full text-left">
        <caption className="sr-only">
          Sample {cabin.label} fares: {caption}
        </caption>
        <thead className="border-b border-midnight/15 text-[0.9375rem] text-charcoal/75 max-md:sr-only">
          <tr className="[&>th]:pb-3 [&>th]:font-medium">
            <th scope="col">{compare}</th>
            <th scope="col" className="text-right">{secondColumn}</th>
            <th scope="col" className="text-right">One way</th>
            <th scope="col" className="text-right">Round trip</th>
            <th scope="col">
              <span className="sr-only">Book</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-midnight/10 max-md:border-t max-md:border-midnight/10">
          {rows.map(({ id, name, href, vehicle, from, to, distanceKm, rates }) => {
            const rate = rates[cabin.key];
            return (
              <tr
                key={id}
                className="max-md:grid max-md:grid-cols-[1fr_1fr_auto] max-md:items-end max-md:gap-x-4 max-md:gap-y-3 max-md:py-4 md:[&>*]:py-2.5"
              >
                <th scope="row" className="font-normal max-md:col-span-3">
                  <Link
                    href={href}
                    className="inline-block py-1 font-display text-lg text-midnight underline decoration-midnight/20 decoration-1 underline-offset-[6px] transition-colors hover:decoration-gold"
                  >
                    {name}
                  </Link>
                </th>
                <FareCell label={secondColumn} className="max-md:hidden">
                  {compare === "Route" ? `${distanceKm} km` : formatRupees(rate)}
                </FareCell>
                <FareCell label="One way">{formatRupees(rate * distanceKm)}</FareCell>
                <FareCell label="Round trip">{formatRupees(rate * distanceKm * 2)}</FareCell>
                <td className="text-right md:w-40">
                  <button
                    type="button"
                    onClick={() =>
                      startEnquiry({
                        pickup: from,
                        destination: to,
                        interest: `${from} to ${to}, ${vehicle}, ${cabin.label}`,
                      })
                    }
                    aria-label={`Book ${vehicle}, ${from} to ${to}`}
                    className="btn btn-line min-h-11 px-5 py-2"
                  >
                    Book
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p className="mt-6 max-w-2xl leading-relaxed text-charcoal/80">{note}</p>
    </div>
  );
}

interface FareCellProps {
  label: string;
  className?: string;
  children: string;
}

/** The column heading is repeated in the cell on phones, where the table stacks. */
function FareCell({ label, className = "", children }: FareCellProps) {
  return (
    <td className={`md:text-right ${className}`}>
      <span aria-hidden="true" className="block text-[0.8125rem] text-charcoal/75 md:hidden">
        {label}
      </span>
      <span className="font-semibold tabular-nums text-midnight">{children}</span>
    </td>
  );
}
