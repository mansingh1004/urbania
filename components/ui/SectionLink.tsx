"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

interface SectionLinkProps extends Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> {
  /** Id of a homepage element. */
  section: string;
}

/**
 * Link to part of the homepage. Next.js only scrolls when the hash changes, so
 * a second click on the same link would do nothing without the handler here.
 */
export function SectionLink({ section, ...props }: SectionLinkProps) {
  function handleNavigate() {
    if (window.location.pathname !== "/" || window.location.hash !== `#${section}`) return;
    // Wait for the mobile menu to close and release the scroll lock.
    window.setTimeout(() => document.getElementById(section)?.scrollIntoView(), 60);
  }

  return <Link href={`/#${section}`} onNavigate={handleNavigate} {...props} />;
}
