import { destinations, formatRupees, services, vehicles } from "./data";
import { routes, startingFare } from "./routes";
import type { SectionId } from "./site";

interface MenuItem {
  label: string;
  href: string;
  detail?: string;
}

export interface NavMenu {
  items: MenuItem[];
  /** Detail pages live under this path. */
  base: string;
  viewAll: string;
  /** Page that lists everything. Without one, the homepage section does. */
  indexPage?: string;
  /** Short labels that fit two across on a phone. */
  compact?: boolean;
  columns: 2 | 3;
}

/**
 * Dropdowns in the navbar, by section. Built on the server and handed to the
 * navbar as plain text, so browsers do not download the route descriptions.
 */
export const menus: Partial<Record<SectionId, NavMenu>> = {
  fleet: {
    base: "/vehicles",
    viewAll: `View all ${vehicles.length} vehicles`,
    columns: 2,
    items: vehicles.map(({ id, name, seats, rates }) => ({
      label: name,
      href: `/vehicles/${id}`,
      detail: `${seats} passengers, from ${formatRupees(rates.nonAc)} per km`,
    })),
  },
  services: {
    base: "/services",
    viewAll: `View all ${services.length} services`,
    columns: 2,
    items: services.map(({ id, name }) => ({ label: name, href: `/services/${id}` })),
  },
  destinations: {
    base: "/destinations",
    viewAll: `View all ${destinations.length} destinations`,
    indexPage: "/destinations",
    compact: true,
    columns: 3,
    items: destinations.map(({ id, name, from, distanceKm }) => ({
      label: name,
      href: `/destinations/${id}`,
      detail: `${distanceKm} km from ${from}`,
    })),
  },
  routes: {
    base: "/routes",
    viewAll: `View all ${routes.length} routes`,
    indexPage: "/routes",
    columns: 3,
    items: routes
      .filter(({ popular }) => popular)
      .map(({ id, from, to, distanceKm, driveTime }) => ({
        label: `${from} to ${to}`,
        href: `/routes/${id}`,
        detail: `${distanceKm} km, ${driveTime}, from ${formatRupees(startingFare(distanceKm))}`,
      })),
  },
};
