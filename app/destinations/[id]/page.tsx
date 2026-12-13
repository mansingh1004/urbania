import type { Metadata } from "next";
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
import { HighlightGrid } from "@/components/HighlightGrid";
import { FareNote, RouteList } from "@/components/RouteList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { destinations, formatRupees } from "@/lib/data";
import { fleetFares } from "@/lib/fares";
import { guides } from "@/lib/guides";
import { routesFor, startingFare } from "@/lib/routes";

/**
 * Every page here is written at build time, so it is sent complete, without a
 * loading state, and an unknown id gets a real 404.
 */
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return destinations.map(({ id }) => ({ id }));
}

function findDestination(id: string) {
  return destinations.find((destination) => destination.id === id);
}

export async function generateMetadata({
  params,
}: PageProps<"/destinations/[id]">): Promise<Metadata> {
  const destination = findDestination((await params).id);
  if (!destination) return {};
  const { name, details } = destination;
  return {
    title: `${name} Trip by Force Urbania with Chauffeur`,
    description: `${details} Places to see, day plans, best time to visit and fares.`,
  };
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[id]">) {
  const destination = findDestination((await params).id);
  if (!destination) notFound();

  const { id, name, details, from, distanceKm, driveTime, suggestedStay, photo } = destination;
  const guide = guides[id];
  const draft = { destination: name, interest: `Journey to ${name}` };
  const whatsappMessage = `Hello, I would like a quotation for a trip to ${name}.`;

  return (
    <>
      <GuideHero
        parent={{ label: "Destinations", href: "/destinations" }}
        title={name}
        intro={details}
        photo={photo}
        facts={[
          { term: "Region", value: guide.region },
          { term: "Known for", value: guide.knownFor },
          { term: "Nearest airport", value: guide.airport },
          { term: "Best months", value: guide.bestMonths },
          { term: "Suggested stay", value: suggestedStay },
        ]}
        draft={draft}
        whatsappMessage={whatsappMessage}
      />

      <HighlightGrid title={`Places to see in ${name}`} items={guide.places} />

      <GuideDetails
        label={`About ${name}`}
        panel={tripPanel({ from, to: name, distanceKm, driveTime })}
        draft={draft}
        whatsappMessage={whatsappMessage}
        tabs={[
          {
            label: "Overview",
            content: (
              <>
                <TabHeading>{name} with your own chauffeur</TabHeading>
                <Paragraphs items={guide.overview} />
                <SubHeading>How groups use the vehicle here</SubHeading>
                <CheckList items={guide.uses} />
              </>
            ),
          },
          {
            label: "Day plans",
            content: (
              <>
                <TabHeading>Sample plans</TabHeading>
                <Paragraphs items={["Use these as a starting point. The order and timing are yours to change."]} />
                <NamedList items={guide.plans} />
              </>
            ),
          },
          {
            label: "Local tips",
            content: (
              <>
                <TabHeading>Good to know before you go</TabHeading>
                <CheckList items={guide.tips} />
              </>
            ),
          },
          {
            label: "Best time",
            content: (
              <>
                <TabHeading>Best time to visit {name}</TabHeading>
                <Paragraphs items={guide.season} />
              </>
            ),
          },
          {
            label: "Getting there",
            content: (
              <>
                <TabHeading>Getting to {name}</TabHeading>
                <Paragraphs items={guide.arriving} />
                <SubHeading>Where we can pick you up</SubHeading>
                <CheckList items={guide.pickups} />
              </>
            ),
          },
        ]}
      />

      <section aria-label="Fares" className="section-y bg-white">
        <div className="shell">
          <SectionHeading
            title={`Fares from ${from}`}
            description={`${from} to ${name} for every vehicle in the fleet, from the 9 seater Urbania to the 55 seater bus.`}
          />
          <FareTable {...fleetFares(from, name, distanceKm)} />
        </div>
      </section>

      <section aria-label="Routes" className="section-y">
        <div className="shell">
          <SectionHeading
            title={`Routes to and from ${name}`}
            description="Open a route for its stops, the best season and who it suits."
          />
          <RouteList routes={routesFor(id)} />
          <FareNote />
        </div>
      </section>

      <FAQ
        title={`Questions about ${name}`}
        items={[
          ...guide.faqs,
          {
            question: `How far is ${name} from ${from}, and what does it cost?`,
            answer: `It is about ${distanceKm} km and usually takes around ${driveTime}. At our sample rates a one-way trip starts from ${formatRupees(startingFare(distanceKm))} in a 9 seater without AC. Tolls, parking and driver allowance are extra and are listed in your quotation.`,
          },
        ]}
      />

      <ContactSection />
    </>
  );
}
