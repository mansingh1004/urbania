import { Check, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { formatRupees } from "@/lib/data";
import type { Named } from "@/lib/guides";
import { startingFare } from "@/lib/routes";
import { site, whatsappLink } from "@/lib/site";
import { EnquiryButton } from "./EnquiryButton";
import type { EnquiryDraft } from "./Providers";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { Tabs, type Tab } from "./ui/Tabs";

interface BookingPanel {
  title: string;
  detail: string;
  fareLabel: string;
  fare: string;
  fareNote: string;
}

interface Trip {
  from: string;
  to: string;
  distanceKm: number;
  driveTime: string;
}

/** Booking panel for a journey with a known distance. */
export function tripPanel({ from, to, distanceKm, driveTime }: Trip): BookingPanel {
  return {
    title: `${from} to ${to}`,
    detail: `About ${distanceKm} km, ${driveTime}`,
    fareLabel: "One way from",
    fare: formatRupees(startingFare(distanceKm)),
    fareNote: "9 seater, Non-AC. Sample fare.",
  };
}

interface GuideDetailsProps {
  label: string;
  tabs: Tab[];
  panel: BookingPanel;
  draft: Partial<EnquiryDraft>;
  whatsappMessage: string;
}

/** Tabbed description with a booking panel that stays in view on wide screens. */
export function GuideDetails({ label, tabs, panel, draft, whatsappMessage }: GuideDetailsProps) {
  return (
    <section aria-label={label} className="section-y">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16 xl:gap-24">
        <Tabs label={label} tabs={[...tabs, { label: "How to book", content: <Booking /> }]} />

        <aside aria-label="Plan your trip" className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-midnight p-7 text-white">
            <p className="font-display text-xl leading-tight">{panel.title}</p>
            <p className="mt-2 text-white/80">{panel.detail}</p>
            <p className="mt-6 border-t border-white/15 pt-5 text-white/80">
              {panel.fareLabel}
              <span className="block font-display text-[2rem] leading-tight text-gold">
                {panel.fare}
              </span>
              <span className="text-[0.9375rem]">{panel.fareNote}</span>
            </p>
            <div className="mt-6 grid gap-2.5">
              <EnquiryButton draft={draft} className="btn btn-gold w-full">
                Request a Quotation
              </EnquiryButton>
              <a
                href={whatsappLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <WhatsAppIcon className="size-[1.125rem]" />
                WhatsApp Us
              </a>
              <a href={site.phone.href} className="btn btn-ghost">
                <Phone className="size-4" aria-hidden="true" />
                Call Us
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

const steps: Named[] = [
  {
    name: "Send your plan",
    detail: "Dates, pickup point, destination and the number of passengers. Mention bags and any stops.",
  },
  {
    name: "Choose the vehicle",
    detail: "We suggest a size for your group and luggage, with or without AC.",
  },
  {
    name: "Receive your quotation",
    detail: "It lists the vehicle, included kilometres, tolls and driver allowance, so you can compare.",
  },
  {
    name: "Confirm and travel",
    detail: "Accept the quotation, receive your chauffeur's details and meet at the pickup point.",
  },
];

function Booking() {
  return (
    <>
      <TabHeading>How to book</TabHeading>
      <ol className="mt-5 space-y-5">
        {steps.map(({ name, detail }, index) => (
          <li key={name} className="grid grid-cols-[2.75rem_1fr] gap-x-4">
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full bg-midnight font-display text-lg text-gold"
            >
              {index + 1}
            </span>
            <div className="pt-0.5">
              <h3 className="font-semibold text-midnight">{name}</h3>
              <p className="mt-0.5 leading-relaxed text-charcoal/85">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <SubHeading>What decides the fare</SubHeading>
      <CheckList
        items={[
          "The vehicle you choose, and whether you want AC",
          "One way, same-day return or several days",
          "Total distance, including sightseeing and detours",
          "Tolls, parking, state taxes and night halts",
        ]}
      />
    </>
  );
}

export function TabHeading({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-2xl leading-tight text-midnight sm:text-[1.75rem]">{children}</h2>;
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="mt-7 text-lg font-semibold text-midnight">{children}</h3>;
}

export function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="mt-4 max-w-[42rem] space-y-4 leading-relaxed text-charcoal/90">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 max-w-[42rem] space-y-3 leading-relaxed text-charcoal/90">
      {items.map((text) => (
        <li key={text} className="flex gap-3.5">
          <Check className="mt-0.5 size-5 shrink-0 text-[#8a6a22]" strokeWidth={2} aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  );
}

/** Name on the left, description on the right. */
export function NamedList({ items }: { items: Named[] }) {
  return (
    <dl className="mt-6 divide-y divide-midnight/10 border-y border-midnight/10">
      {items.map(({ name, detail }) => (
        <div key={name} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[13rem_1fr]">
          <dt className="font-display text-lg leading-snug text-midnight">{name}</dt>
          <dd className="leading-relaxed text-charcoal/90">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
