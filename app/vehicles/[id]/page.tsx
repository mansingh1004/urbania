import type { Metadata } from "next";
import Image from "next/image";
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
} from "@/components/GuideDetails";
import { GuideHero } from "@/components/GuideHero";
import { Reveal } from "@/components/ui/Reveal";
import { SeatPlan } from "@/components/ui/SeatPlan";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleList } from "@/components/VehicleList";
import { formatRupees, vehicles } from "@/lib/data";
import { vehicleFares } from "@/lib/fares";
import { vehicleGuides } from "@/lib/vehicleGuides";

// Written at build time, so it is sent complete and an unknown id gets a real 404.
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return vehicles.map(({ id }) => ({ id }));
}

function findVehicle(id: string) {
  return vehicles.find((vehicle) => vehicle.id === id);
}

export async function generateMetadata({
  params,
}: PageProps<"/vehicles/[id]">): Promise<Metadata> {
  const vehicle = findVehicle((await params).id);
  if (!vehicle) return {};
  return {
    title: `${vehicle.name} on Rent with Chauffeur`,
    description: `${vehicle.description} Seating, luggage space and sample fares on popular routes.`,
  };
}

export default async function VehiclePage({ params }: PageProps<"/vehicles/[id]">) {
  const vehicle = findVehicle((await params).id);
  if (!vehicle) notFound();

  const { id, name, seats, tagline, description, layout, luggage, idealFor, rates } = vehicle;
  const guide = vehicleGuides[id];
  const draft = { interest: name };
  const whatsappMessage = `Hello, I would like a quotation for the ${name}.`;

  return (
    <>
      <GuideHero
        parent={{ label: "Our Fleet", href: "/#fleet" }}
        title={name}
        intro={description}
        photo={vehicle.photo}
        widePhoto
        facts={[
          { term: "Passengers", value: `${seats}, plus the chauffeur` },
          { term: "Luggage", value: luggage },
          { term: "With AC", value: `${formatRupees(rates.ac)} per km` },
          { term: "Without AC", value: `${formatRupees(rates.nonAc)} per km` },
        ]}
        draft={draft}
        whatsappMessage={whatsappMessage}
      />

      <section aria-label="Inside the cabin" className="section-y bg-white">
        <div className="shell">
          <SectionHeading
            title="Inside the cabin"
            description={`${tagline}. ${guide.seating[0]}`}
          />
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {vehicle.interiors.map((photo, index) => (
              <li key={photo.alt}>
                <Reveal delay={index * 0.08}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    placeholder="blur"
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="aspect-[4/3] w-full rounded-3xl object-cover"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl leading-relaxed text-charcoal/80">
            Photographs are representative and may show comparable vehicles. We confirm your
            exact vehicle and layout before you book.
          </p>
        </div>
      </section>

      <GuideDetails
        label={`About the ${name}`}
        panel={{
          title: name,
          detail: `${seats} passengers with chauffeur`,
          fareLabel: "Per km from",
          fare: formatRupees(rates.nonAc),
          fareNote: `Non-AC. With AC it is ${formatRupees(rates.ac)}. Sample fares.`,
        }}
        draft={draft}
        whatsappMessage={whatsappMessage}
        tabs={[
          {
            label: "Overview",
            content: (
              <>
                <TabHeading>{tagline}</TabHeading>
                <Paragraphs items={guide.overview} />
                <SubHeading>Ideal for</SubHeading>
                <CheckList items={idealFor} />
              </>
            ),
          },
          {
            label: "Seats and luggage",
            content: (
              <>
                <TabHeading>Seats and luggage</TabHeading>
                <SeatPlan
                  layout={layout}
                  className="mt-7 h-auto max-h-32 w-auto max-w-full text-midnight"
                />
                <Paragraphs items={guide.seating} />
                <SubHeading>Luggage space</SubHeading>
                <Paragraphs items={[guide.luggage]} />
              </>
            ),
          },
          {
            label: "Trips it suits",
            content: (
              <>
                <TabHeading>Trips it suits</TabHeading>
                <NamedList items={guide.trips} />
              </>
            ),
          },
          {
            label: "Good to know",
            content: (
              <>
                <TabHeading>Good to know before you book</TabHeading>
                <CheckList items={guide.tips} />
              </>
            ),
          },
        ]}
      />

      <section aria-label="Fares" className="section-y bg-white">
        <div className="shell">
          <SectionHeading
            title="Fares on popular routes"
            description={`What the ${name} costs, one way and return. Open a route for its stops and best season.`}
          />
          <FareTable {...vehicleFares(vehicle)} />
        </div>
      </section>

      <section aria-label="Other vehicles" className="section-y">
        <div className="shell">
          <SectionHeading title="Compare other sizes" />
          <VehicleList
            items={vehicles
              .filter((other) => other !== vehicle)
              .map((other) => ({ vehicle: other, note: other.tagline }))}
          />
        </div>
      </section>

      <FAQ title={`Questions about the ${name}`} items={guide.faqs} />

      <ContactSection />
    </>
  );
}
