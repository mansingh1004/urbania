import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  title: string;
  description?: string;
  tone?: "light" | "dark";
  /** Optional controls or link shown beside the heading on wide screens. */
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  title,
  description,
  tone = "light",
  action,
  className = "",
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <Reveal
      className={`mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        <h2 className={`display-lg ${dark ? "text-white" : "text-midnight"}`}>
          {title}
        </h2>
        {description && (
          <p
            className={`mt-4 max-w-xl text-lg leading-relaxed ${
              dark ? "text-white/75" : "text-charcoal/80"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action}
    </Reveal>
  );
}
