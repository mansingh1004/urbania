"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Faq } from "@/lib/guides";

/** Questions and answers, one open at a time. The first starts open. */
export function Accordion({ items }: { items: Faq[] }) {
  const id = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-midnight/15">
      {items.map(({ question, answer }, index) => {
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
                className="group flex w-full items-center justify-between gap-6 py-4 text-left font-display text-lg text-midnight sm:text-xl"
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
                  <p className="max-w-2xl pb-5 pr-12 leading-relaxed text-charcoal/85">
                    {answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
