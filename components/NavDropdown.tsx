"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, type PointerEvent, type ReactNode } from "react";
import type { NavMenu } from "@/lib/menus";
import type { SectionId } from "@/lib/site";
import { SectionLink } from "./ui/SectionLink";

interface NavDropdownProps {
  label: string;
  section: SectionId;
  menu: NavMenu;
  active: boolean;
  open: boolean;
  onOpen: (section: SectionId) => void;
  onClose: (section: SectionId) => void;
}

/** Navbar item for wide screens. Opens on hover with a mouse, and on click for everyone. */
export function NavDropdown({
  label,
  section,
  menu,
  active,
  open,
  onOpen,
  onClose,
}: NavDropdownProps) {
  const panelId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number>(undefined);
  /** A click straight after hovering should keep the menu open, not shut it. */
  const openedByHover = useRef(false);

  const close = useCallback(() => onClose(section), [onClose, section]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  function handlePointerEnter(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (open) return;
    openedByHover.current = true;
    onOpen(section);
  }

  function handlePointerLeave(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    // Short grace period, so cutting a corner does not close the menu.
    closeTimer.current = window.setTimeout(close, 160);
  }

  function handleClick() {
    if (open && !openedByHover.current) close();
    else onOpen(section);
    openedByHover.current = false;
  }

  return (
    <li
      ref={rootRef}
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) close();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-current={active ? "true" : undefined}
        onClick={handleClick}
        className={`group relative flex items-center gap-1 whitespace-nowrap py-3 text-[0.9375rem] font-medium transition-colors hover:text-white ${
          open ? "text-white" : "text-white/90"
        }`}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2}
          className={`size-4 transition-transform duration-300 ease-luxe ${
            open ? "rotate-180 text-gold" : "text-white/70"
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-gold transition-transform duration-400 ease-luxe group-hover:scale-x-100 ${
            active || open ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          // The padding bridges the gap to the button, so the pointer never leaves the item.
          <div id={panelId} className="absolute left-1/2 top-full -translate-x-1/2 pt-4">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-2xl bg-white p-3 text-midnight shadow-lift ring-1 ring-midnight/10 ${
                menu.columns === 3 ? "w-[46rem]" : "w-[34rem]"
              }`}
            >
              <ul className={`grid ${menu.columns === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                {menu.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className="block rounded-xl px-4 py-2.5 transition-colors hover:bg-ivory focus-visible:-outline-offset-2"
                    >
                      <span className="block font-semibold leading-snug">{item.label}</span>
                      {item.detail && (
                        <span className="mt-0.5 block text-sm leading-snug text-charcoal/75">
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
                onClick={close}
                className="group mt-2 flex items-center justify-between rounded-xl bg-ivory px-4 py-3.5 font-semibold transition-colors hover:bg-gold focus-visible:-outline-offset-2"
              >
                {menu.viewAll}
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-[1.125rem] transition-transform duration-300 ease-luxe group-hover:translate-x-1"
                />
              </ViewAllLink>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </li>
  );
}

interface ViewAllLinkProps {
  menu: NavMenu;
  section: SectionId;
  onClick: () => void;
  className: string;
  children: ReactNode;
}

/** Opens the index page, or the homepage section where there is none. */
export function ViewAllLink({ menu, section, ...props }: ViewAllLinkProps) {
  if (menu.indexPage) return <Link href={menu.indexPage} {...props} />;
  return <SectionLink section={section} {...props} />;
}
