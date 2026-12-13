import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import { EnquiryButton } from "./EnquiryButton";
import type { EnquiryDraft } from "./Providers";
import { WhatsAppIcon } from "./ui/BrandIcons";

interface GuideHeroProps {
  /** Index page this one belongs to. */
  parent: { label: string; href: string };
  title: string;
  intro: string;
  photo: Photo;
  /** Keeps the whole vehicle in frame. */
  widePhoto?: boolean;
  facts: { term: string; value: string }[];
  draft: Partial<EnquiryDraft>;
  whatsappMessage: string;
}

/** Opening block shared by the destination and route pages. */
export function GuideHero({
  parent,
  title,
  intro,
  photo,
  widePhoto = false,
  facts,
  draft,
  whatsappMessage,
}: GuideHeroProps) {
  return (
    <div className="bg-midnight pt-[4.5rem] text-white">
      <div className="shell grid gap-x-16 gap-y-8 pb-10 pt-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:pb-12 lg:pt-10">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-white/75">
              <li>
                <Link href="/" className="inline-block py-2 hover:text-gold">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-x-2">
                <ChevronRight className="size-4" aria-hidden="true" />
                <Link href={parent.href} className="inline-block py-2 hover:text-gold">
                  {parent.label}
                </Link>
              </li>
              <li aria-current="page" className="flex items-center gap-x-2 py-2 text-white">
                <ChevronRight className="size-4" aria-hidden="true" />
                {title}
              </li>
            </ol>
          </nav>
          <h1 className="mt-5 font-display text-[clamp(2.125rem,1.6rem+2vw,3.25rem)] leading-[1.1] tracking-[-0.01em]">
            {title}
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-white/85">{intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <EnquiryButton draft={draft}>Book Your Ride</EnquiryButton>
            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <WhatsAppIcon className="size-[1.125rem]" />
              WhatsApp Us
            </a>
          </div>
        </div>

        <div
          className={`relative overflow-hidden rounded-3xl bg-royal ${
            widePhoto ? "aspect-[3/2]" : "aspect-[4/3] lg:aspect-[6/5]"
          }`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            placeholder="blur"
            sizes="(max-width: 1024px) 110vw, 900px"
            className="object-cover"
            style={{ objectPosition: photo.widePosition }}
          />
        </div>
      </div>

      <div className="border-t border-white/12 bg-royal">
        <dl className="shell grid grid-cols-2 gap-x-6 gap-y-5 py-5 lg:flex lg:justify-between lg:gap-x-12">
          {facts.map(({ term, value }) => (
            <div key={term} className="lg:max-w-64">
              <dt className="text-[0.9375rem] text-white/75">{term}</dt>
              <dd className="mt-0.5 font-semibold leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
