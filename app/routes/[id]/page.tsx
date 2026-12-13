import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { FAQ } from "@/components/FAQ";
import { FareTable } from "@/components/FareTable";
import {
  CheckList,
  GuideDetails,
  NamedList,
  Paragraphs,
  SubHeading,
  TabHeading,
  tripPanel,
} from "@/components/GuideDetails";
import { GuideHero } from "@/components/GuideHero";
import { FareNote, RouteList } from "@/components/RouteList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { destinations, formatRupees } from "@/lib/data";
import { fleetFares } from "@/lib/fares";
import { guides } from "@/lib/guides";
import { getRoute, routes, routesFor, startingFare } from "@/lib/routes";

/**
 * Every page here is written at build time, so it is sent complete, without a
 * loading state, and an unknown id gets a real 404.
 */
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return routes.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/routes/[id]">): Promise<Metadata> {
  const route = getRoute((await params).id);
  if (!route) return {};
  const { from, to, distanceKm, driveTime, via } = route;
  return {
    title: `${from} to ${to} by Force Urbania`,
    description: `${from} to ${to} by road with a chauffeur: about ${distanceKm} km and ${driveTime} via ${via}. Stops, best season and fares for every vehicle.`,
  };
}

export default async function RoutePage({ params }: PageProps<"/routes/[id]">) {
  const route = getRoute((await params).id);
  if (!route) notFound();

  const { from, to, distanceKm, driveTime } = route;
  const title = `${from} to ${to}`;
  const fare = formatRupees(startingFare(distanceKm));
  const destination = destinations.find(({ id }) => id === route.destinationId)!;
  const draft = { pickup: from, destination: to, interest: title };
  const whatsappMessage = `Hello, I would like a quotation for ${title}.`;

  // Same destination first, then others from the same starting point.
  const related = [
    ...new Set([
      ...routesFor(route.destinationId),
      ...routes.filter((other) => other.from === from),
      ...(route.originId ? routesFor(route.originId) : []),
    ]),
  ]
    .filter((other) => other !== route)
    .slice(0, 5);

  return (
    <>
      <GuideHero
        parent={{ label: "Routes", href: "/routes" }}
        title={title}
        intro={route.intro}
        photo={destination.photo}
        facts={[
          { term: "Distance", value: `About ${distanceKm} km` },
          { term: "Drive time", value: `About ${driveTime}` },
          { term: "One way from", value: fare },
          { term: "Best for", value: route.bestFor },
        ]}
        draft={draft}
        whatsappMessage={whatsappMessage}
      />

      <GuideDetails
        label={`About ${title}`}
        panel={tripPanel(route)}
        draft={draft}
        whatsappMessage={whatsappMessage}
        tabs={[
          {
            label: "Overview",
            content: (
              <>
                <TabHeading>The road from {title}</TabHeading>
                <Paragraphs items={route.overview} />
                <SubHeading>Our advice</SubHeading>
                <Paragraphs items={[route.tip]} />
              </>
            ),
          },
          {
            label: "Stops",
            content: (
              <>
                <TabHeading>Stops on the way</TabHeading>
                <NamedList items={route.stops} />
              </>
            ),
          },
          {
            label: "What to see",
            content: (
              <>
                <TabHeading>What to see in {destination.name}</TabHeading>
                <NamedList items={guides[destination.id].places} />
                <Link href={`/destinations/${destination.id}`} className="btn btn-navy mt-8">
                  Full Guide to {destination.name}
                  <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                </Link>
              </>
            ),
          },
          {
            label: "Best time",
            content: (
              <>
                <TabHeading>Best time to travel</TabHeading>
                <Paragraphs items={route.season} />
              </>
            ),
          },
          {
            label: "Who it suits",
            content: (
              <>
                <TabHeading>Choosing a vehicle for this route</TabHeading>
                <CheckList items={route.suits} />
                <Paragraphs
                  items={[
                    "Count passengers and bags together. If you are close to the limit, take the next size up, because a spare seat makes a long drive much easier.",
                  ]}
                />
              </>
            ),
          },
        ]}
      />

      <section aria-label="Fares" className="section-y bg-white">
        <div className="shell">
          <SectionHeading
            title={`${title} fares`}
            description="Sample fares for every vehicle in the fleet. Switch between AC and Non-AC to compare."
          />
          <FareTable {...fleetFares(from, to, distanceKm)} />
        </div>
      </section>

      <section aria-label="More routes" className="section-y">
        <div className="shell">
          <SectionHeading title="More routes to consider" />
          <RouteList routes={related} />
          <FareNote />
        </div>
      </section>

      <FAQ
        title={`Questions about ${title}`}
        items={[
          {
            question: `How far is ${to} from ${from} by road?`,
            answer: `About ${distanceKm} km via ${route.via}. The drive usually takes around ${driveTime}, and traffic, weather and stops can change that.`,
          },
          {
            question: `What does ${title} cost?`,
            answer: `At our sample rates, one way starts from ${fare} in a 9 seater without AC. The table above shows every vehicle. Tolls, parking and driver allowance are extra and are listed in your quotation.`,
          },
          ...route.faqs,
        ]}
      />

      <ContactSection />
    </>
  );
}
