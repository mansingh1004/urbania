import {
  Armchair,
  BadgeIndianRupee,
  Clock3,
  Headset,
  SprayCan,
  UserRoundCheck,
} from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./ui/Reveal";

const features = [
  {
    icon: Armchair,
    title: "Luxury & Spacious Interiors",
    description:
      "A high roof, wide seats and big windows, so the journey feels shorter than it is.",
  },
  {
    icon: UserRoundCheck,
    title: "Experienced Drivers",
    description:
      "Courteous, licensed chauffeurs who know the ghats, the tolls and the best chai stops.",
  },
  {
    icon: SprayCan,
    title: "Clean & Sanitized Vehicles",
    description:
      "Every cabin is deep-cleaned and checked before it leaves for your pickup.",
  },
  {
    icon: Clock3,
    title: "On-Time Pickup",
    description:
      "We plan around traffic and share driver details ahead of time, so nobody waits at the kerb.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Affordable Premium Travel",
    description:
      "One vehicle for the whole group often costs less per person than several cars.",
  },
  {
    icon: Headset,
    title: "24/7 Customer Assistance",
    description:
      "A real person to call at any hour, from your first question to your final drop.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="section-y bg-midnight text-white">
      <div className="shell">
        <Reveal className="grid gap-4 lg:grid-cols-2 lg:gap-16">
          <h2 className="display-lg">Why travellers choose {site.name}</h2>
          <p className="max-w-xl leading-relaxed text-white/80 lg:pt-1.5">
            We do one thing: private group travel, from the Force Urbania to full-size
            luxury buses. That focus means a fleet kept to a single high standard, chauffeurs who know every
            switch in the cabin, and a team that plans the day with you.
          </p>
        </Reveal>

        <ul className="mt-7 grid gap-px bg-white/12 sm:grid-cols-2 lg:mt-9 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, index) => (
            <li
              key={title}
              className="group relative bg-midnight transition-colors duration-500 hover:bg-royal"
            >
              <Reveal delay={(index % 3) * 0.08} className="p-6 lg:p-7">
                <Icon
                  className="size-8 text-gold transition-transform duration-500 ease-luxe group-hover:-translate-y-1"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-xl leading-snug">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{description}</p>
              </Reveal>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover:scale-x-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
