"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import type { NavMenu } from "@/lib/menus";
import type { SectionId } from "@/lib/site";
import { ViewAllLink } from "./NavDropdown";

interface NavAccordionProps {
  label: string;
  section: SectionId;
  menu: NavMenu;
  open: boolean;
  onToggle: () => void;
  /** Called when a link is chosen. */
  onNavigate: () => void;
}

/** The same dropdown inside the full-screen menu on phones and tablets. */
export function NavAccordion({
  label,
  section,
  menu,
  open,
  onToggle,
  onNavigate,
}: NavAccordionProps) {
  const panelId = useId();

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={onToggle}
        className={`flex w-full items-center justify-between gap-4 py-4 text-left font-display text-2xl transition-colors hover:text-gold ${
          open ? "text-gold" : "text-white"
        }`}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.5}
          className={`size-6 shrink-0 transition-transform duration-300 ease-luxe ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5">
              <ul
                className={`grid gap-x-6 sm:grid-cols-2 md:grid-cols-3 ${
                  menu.compact ? "grid-cols-2" : ""
                }`}
              >
                {menu.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="block py-2.5 text-white transition-colors hover:text-gold focus-visible:-outline-offset-2"
                    >
                      <span className="block text-[1.0625rem] font-medium leading-snug">
                        {item.label}
                      </span>
                      {item.detail && (
                        <span className="mt-0.5 block text-sm leading-snug text-white/70">
                          {item.detail}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
              <ViewAllLink
                menu={menu}
                section={section}
                onClick={onNavigate}
                className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-4 py-3.5 font-semibold text-white transition-colors hover:bg-white/15 focus-visible:-outline-offset-2"
              >
                {menu.viewAll}
                <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-[1.125rem] text-gold" />
              </ViewAllLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
