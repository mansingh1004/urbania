"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { findVisible } from "@/lib/findVisible";
import type { NavMenu } from "@/lib/menus";
import { navLinks, site, type SectionId } from "@/lib/site";
import { NavAccordion } from "./NavAccordion";
import { NavDropdown } from "./NavDropdown";
import { Logo } from "./ui/Logo";
import { SectionLink } from "./ui/SectionLink";

interface NavbarProps {
  menus: Partial<Record<SectionId, NavMenu>>;
}

export function Navbar({ menus }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  /** Open dropdown on wide screens. */
  const [openId, setOpenId] = useState<SectionId | null>(null);
  /** Open list inside the phone menu. */
  const [expandedId, setExpandedId] = useState<SectionId | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 32));

  // Highlight the section crossing the middle of the screen.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of navLinks) {
      const section = findVisible(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(width >= 80rem)");
    const close = () => {
      setMenuOpen(false);
      setExpandedId(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  // Only closes the named one: the pointer may already have opened its neighbour.
  const closeDropdown = useCallback(
    (id: SectionId) => setOpenId((current) => (current === id ? null : current)),
    [],
  );

  function closeMenu() {
    setMenuOpen(false);
    setExpandedId(null);
  }

  function isActive(id: SectionId) {
    if (isHome) return activeId === id;
    const base = menus[id]?.base;
    return base !== undefined && `${pathname}/`.startsWith(`${base}/`);
  }

  const solid = scrolled || menuOpen || !isHome;

  return (
    <header className="fixed inset-x-0 top-0 z-40" data-menu-open={menuOpen}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 border-b border-white/10 bg-midnight shadow-[0_10px_30px_-18px_rgb(0_0_0/0.8)]"
        initial={false}
        animate={{ opacity: solid ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />

      <nav
        aria-label="Main"
        className={`shell relative flex h-[4.5rem] items-center justify-between transition-[height] duration-400 ease-luxe ${
          solid ? "" : "lg:h-24"
        }`}
      >
        <SectionLink section="home" aria-label={`${site.name}, home`} onClick={closeMenu}>
          <Logo />
        </SectionLink>

        <ul className="hidden items-center gap-7 xl:flex">
          {navLinks.map(({ label, id }) => {
            const active = isActive(id);
            const menu = menus[id];
            if (menu) {
              return (
                <NavDropdown
                  key={id}
                  label={label}
                  section={id}
                  menu={menu}
                  active={active}
                  open={openId === id}
                  onOpen={setOpenId}
                  onClose={closeDropdown}
                />
              );
            }
            return (
              <li key={id}>
                <SectionLink
                  section={id}
                  aria-current={active ? "true" : undefined}
                  className="group relative block py-3 text-[0.9375rem] font-medium text-white/90 transition-colors hover:text-white"
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-gold transition-transform duration-400 ease-luxe group-hover:scale-x-100 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </SectionLink>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <SectionLink section="enquiry-form" className="btn btn-gold max-sm:hidden">
            Book Your Ride
          </SectionLink>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            className="grid size-12 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-gold xl:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-[4.5rem] h-[calc(100dvh-4.5rem)] overflow-y-auto bg-midnight xl:hidden"
          >
            <ul className="shell flex flex-col pt-4">
              {navLinks.map(({ label, id }, index) => {
                const menu = menus[id];
                return (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 + index * 0.04,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-white/10"
                  >
                    {menu ? (
                      <NavAccordion
                        label={label}
                        section={id}
                        menu={menu}
                        open={expandedId === id}
                        onToggle={() => setExpandedId(expandedId === id ? null : id)}
                        onNavigate={closeMenu}
                      />
                    ) : (
                      <SectionLink
                        section={id}
                        onClick={closeMenu}
                        className="block py-4 font-display text-2xl text-white transition-colors hover:text-gold"
                      >
                        {label}
                      </SectionLink>
                    )}
                  </motion.li>
                );
              })}
            </ul>
            <div className="shell py-8">
              <SectionLink
                section="enquiry-form"
                onClick={closeMenu}
                className="btn btn-gold w-full"
              >
                Book Your Ride
              </SectionLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
