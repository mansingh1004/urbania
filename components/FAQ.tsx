"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { faqs } from "@/lib/data";
import { useEnquiry } from "./Providers";
import { Reveal } from "./ui/Reveal";

export function FAQ() {
  const id = useId();
  const { startEnquiry } = useEnquiry();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-y bg-white">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="display-lg text-midnight">Questions, answered</h2>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-charcoal/80">
            Planning something that is not covered here? Send us the details and we
            will reply with options.
          </p>
          <button type="button" onClick={() => startEnquiry()} className="btn btn-navy mt-7">
            Ask a Question
          </button>
        </Reveal>

        <Reveal delay={0.1} className="border-t border-midnight/15">
          {faqs.map(({ question, answer }, index) => {
            const expanded = open === index;
            return (
              <div key={question} className="border-b border-midnight/15">
                <h3>
                  <button
                    type="button"
                    id={`${id}-q${index}`}
                    aria-expanded={expanded}
                    aria-controls={`${id}-a${index}`}
                    onClick={() => setOpen(expanded ? null : index)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl text-midnight sm:text-2xl"
                  >
                    {question}
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{ rotate: expanded ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                        expanded ? "bg-gold" : "bg-ivory group-hover:bg-gold/40"
                      }`}
                    >
                      <Plus className="size-5" strokeWidth={1.6} />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      id={`${id}-a${index}`}
                      role="region"
                      aria-labelledby={`${id}-q${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-12 text-lg leading-relaxed text-charcoal/85">
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
