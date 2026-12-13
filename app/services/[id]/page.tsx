import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { FAQ } from "@/components/FAQ";
import {
  CheckList,
  GuideDetails,
  NamedList,
  Paragraphs,
  SubHeading,
  TabHeading,
} from "@/components/GuideDetails";
import { GuideHero } from "@/components/GuideHero";
import { HighlightGrid } from "@/components/HighlightGrid";
import { FareNote, RouteList } from "@/components/RouteList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleList } from "@/components/VehicleList";
import { formatRupees, services, vehicles } from "@/lib/data";
import { routes, startingFare } from "@/lib/routes";
import { serviceGuides } from "@/lib/serviceGuides";

// Written at build time, so it is sent complete and an unknown id gets a real 404.
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return services.map(({ id }) => ({ id }));
}

function findService(id: string) {
  return services.find((service) => service.id === id);
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[id]">): Promise<Metadata> {
  const service = findService((await params).id);
  if (!service) return {};
  return {
    title: `${service.name} by Force Urbania and Luxury Bus`,
    description: serviceGuides[service.id].intro,
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[id]">) {
  const service = findService((await params).id);
  if (!service) notFound();

  const { id, name, photo } = service;
  const guide = serviceGuides[id];
  const draft = { interest: name };
  const whatsappMessage = `Hello, I would like a quotation for ${name}.`;

  return (
    <>
      <GuideHero
        parent={{ label: "Services", href: "/#services" }}
        title={name}
        intro={guide.intro}
        photo={photo}
        facts={[
          { term: "Group size", value: guide.facts.groupSize },
          { term: "Usual hire", value: guide.facts.usualHire },
          { term: "Book ahead", value: guide.facts.bookAhead },
          { term: "Popular for", value: guide.facts.popularFor },
        ]}
        draft={draft}
        whatsappMessage={whatsappMessage}
      />

      <HighlightGrid title="What we take care of" items={guide.handled} />

      <GuideDetails
        label={`About ${name}`}
        panel={{
          title: name,
          detail: `Usual hire: ${guide.facts.usualHire.toLowerCase()}`,
          fareLabel: "Per km from",
          fare: formatRupees(startingFare(1)),
          fareNote: "9 seater, Non-AC. Sample fare.",
        }}
        draft={draft}
        whatsappMessage={whatsappMessage}
        tabs={[
          {
            label: "Overview",
            content: (
              <>
                <TabHeading>How we help</TabHeading>
                <Paragraphs items={guide.overview} />
                <SubHeading>Good for</SubHeading>
                <CheckList items={guide.goodFor} />
              </>
            ),
          },
          {
            label: "How it runs",
            content: (
              <>
                <TabHeading>From first message to final drop</TabHeading>
                <NamedList items={guide.steps} />
              </>
            ),
          },
          {
            label: "Planning tips",
            content: (
              <>
                <TabHeading>Planning tips</TabHeading>
                <CheckList items={guide.tips} />
              </>
            ),
          },
        ]}
      />

      <section aria-label="Vehicles" className="section-y bg-white">
        <div className="shell">
          <SectionHeading
            title="Vehicles we suggest"
            description="Open a vehicle for its seating plan, luggage space and fares."
          />
          <VehicleList
            items={guide.vehicles.map((pick) => ({
              vehicle: vehicles.find((vehicle) => vehicle.id === pick.id)!,
              note: pick.reason,
            }))}
          />
        </div>
      </section>

      <section aria-label="Routes" className="section-y">
        <div className="shell">
          <SectionHeading title="Routes to consider" />
          <RouteList routes={routes.filter((route) => guide.routes.includes(route.id))} />
          <FareNote />
        </div>
      </section>

      <FAQ title={`Questions about ${name}`} items={guide.faqs} />

      <ContactSection />
    </>
  );
}
