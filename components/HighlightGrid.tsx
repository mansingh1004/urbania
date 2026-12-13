import type { Named } from "@/lib/guides";
import { Reveal } from "./ui/Reveal";

interface HighlightGridProps {
  title: string;
  items: Named[];
}

/** Short named entries in columns, such as the sights of a destination. */
export function HighlightGrid({ title, items }: HighlightGridProps) {
  return (
    <section aria-label={title} className="section-y bg-white">
      <div className="shell">
        <Reveal>
          <h2 className="display-lg max-w-2xl text-midnight">{title}</h2>
        </Reveal>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-x-14">
          {items.map(({ name, detail }, index) => (
            <li key={name} className="border-t border-midnight/15 py-5">
              <Reveal delay={(index % 3) * 0.08}>
                <h3 className="font-display text-xl leading-snug text-midnight">{name}</h3>
                <p className="mt-1.5 leading-relaxed text-charcoal/85">{detail}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
