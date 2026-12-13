import type { Metadata } from "next";
import { ArticlePage } from "@/components/ui/ArticlePage";
import { photoCredits } from "@/lib/credits";

export const metadata: Metadata = { title: "Photo Credits" };

const linkClass =
  "underline decoration-gold decoration-2 underline-offset-4 hover:text-midnight";

export default function CreditsPage() {
  return (
    <ArticlePage
      title="Photo Credits"
      intro="Photographs on this website come from Wikimedia Commons and are used under the licences below. Adapted images are shared under the same licence as the original."
    >
      <ul className="divide-y divide-midnight/10 border-y border-midnight/10">
        {photoCredits.map((credit) => (
          <li
            key={credit.usedFor}
            className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[14rem_1fr]"
          >
            <p className="font-semibold text-midnight">{credit.usedFor}</p>
            <p className="min-w-0 break-words leading-relaxed text-charcoal/85">
              <a href={credit.source} className={linkClass}>
                {credit.title}
              </a>{" "}
              by {credit.author},{" "}
              <a href={credit.licenseUrl} className={linkClass}>
                {credit.license}
              </a>
              . Changes: {credit.changes}.
            </p>
          </li>
        ))}
      </ul>
    </ArticlePage>
  );
}
