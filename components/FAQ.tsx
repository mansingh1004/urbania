"use client";

import type { Faq } from "@/lib/guides";
import { useEnquiry } from "./Providers";
import { Accordion } from "./ui/Accordion";
import { Reveal } from "./ui/Reveal";

interface FAQProps {
  items: Faq[];
  title?: string;
}

export function FAQ({ items, title = "Questions, answered" }: FAQProps) {
  const { startEnquiry } = useEnquiry();

  return (
    <section id="faq" className="section-y bg-white">
      <div className="shell grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="display-lg text-midnight">{title}</h2>
          <p className="mt-2 max-w-sm leading-relaxed text-charcoal/80">
            Planning something that is not covered here? Send us the details and we
            will reply with options.
          </p>
          <button type="button" onClick={() => startEnquiry()} className="btn btn-navy mt-5">
            Ask a Question
          </button>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
