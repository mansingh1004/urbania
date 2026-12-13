import type { FareRow } from "@/components/FareTable";
import { vehicles, type Vehicle } from "./data";
import { routes } from "./routes";

const extras =
  "Tolls, parking, state taxes, driver allowance and sightseeing distance are added in your quotation, and so is any minimum distance per day on longer trips.";

/** Every vehicle on one journey. */
export function fleetFares(from: string, to: string, distanceKm: number) {
  return {
    compare: "Vehicle" as const,
    caption: `${from} to ${to}, about ${distanceKm} km one way`,
    note: `Sample fares for about ${distanceKm} km each way. ${extras}`,
    rows: vehicles.map(
      ({ id, name, rates }): FareRow => ({
        id,
        name,
        href: `/vehicles/${id}`,
        vehicle: name,
        from,
        to,
        distanceKm,
        rates,
      }),
    ),
  };
}

/** One vehicle on every popular route. */
export function vehicleFares({ name, rates }: Vehicle) {
  return {
    compare: "Route" as const,
    caption: `${name} on popular routes`,
    note: `Sample fares, worked out as distance multiplied by the rate per km. ${extras}`,
    rows: routes
      .filter(({ popular }) => popular)
      .map(
        ({ id, from, to, distanceKm }): FareRow => ({
          id,
          name: `${from} to ${to}`,
          href: `/routes/${id}`,
          vehicle: name,
          from,
          to,
          distanceKm,
          rates,
        }),
      ),
  };
}
