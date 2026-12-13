"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { services } from "@/lib/data";
import { useEnquiry } from "./Providers";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function ServicesSection() {
  const { startEnquiry } = useEnquiry();

  return (
    <section id="services" className="section-y">
      <div className="shell">
        <SectionHeading
          title="Our Services"
          description="From a single airport run to a week on the road, tell us the occasion and we will plan around it."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {services.map((service, index) => (
            <li key={service.id} className={service.wide ? "lg:col-span-2" : ""}>
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <button
                  type="button"
                  onClick={() => startEnquiry({ interest: service.name })}
                  aria-label={`${service.name}: ${service.description} Enquire now`}
                  className="group relative block h-80 w-full overflow-hidden rounded-3xl bg-royal text-left lg:h-[23rem]"
                >
                  <Image
                    src={service.photo.src}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes={
                      service.wide
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 640px"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 600px"
                    }
                    className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(7_24_39/0.94),rgb(7_24_39/0.7)_34%,rgb(7_24_39/0.05)_72%)]"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                    <span>
                      <span className="block font-display text-[1.375rem] leading-tight">
                        {service.name}
                      </span>
                      <span className="mt-2 block max-w-sm leading-snug text-white/85">
                        {service.description}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 transition-colors duration-400 group-hover:border-gold group-hover:bg-gold group-hover:text-midnight"
                    >
                      <ArrowUpRight className="size-5" strokeWidth={1.6} />
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
