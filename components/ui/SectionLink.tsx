"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { findVisible } from "@/lib/findVisible";

type LinkProps = ComponentProps<typeof Link>;

interface SectionLinkProps extends Omit<LinkProps, "href" | "onNavigate"> {
  /** Id of a homepage element. */
  section: string;
}

/**
 * Link to part of the homepage. If the section is also on the current page,
 * such as the enquiry form on a route page, the visitor stays there. The
 * homepage needs the handler too: Next.js only scrolls when the hash changes,
 * so a second click on the same link would do nothing.
 */
export function SectionLink({ section, ...props }: SectionLinkProps) {
  const handleNavigate: LinkProps["onNavigate"] = (event) => {
    const { pathname, hash } = window.location;
    if (!findVisible(section)) return;
    if (pathname === "/" && hash !== `#${section}`) return;
    event.preventDefault();
    // Wait for the mobile menu to close and release the scroll lock.
    window.setTimeout(() => findVisible(section)?.scrollIntoView(), 60);
  };

  return <Link href={`/#${section}`} onNavigate={handleNavigate} {...props} />;
}
