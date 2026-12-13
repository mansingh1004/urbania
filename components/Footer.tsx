import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { destinations, services } from "@/lib/data";
import { navLinks, site, socialLinks } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "./ui/BrandIcons";
import { Logo } from "./ui/Logo";
import { SectionLink } from "./ui/SectionLink";

const socialIcons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  YouTube: YouTubeIcon,
  LinkedIn: LinkedInIcon,
};

const linkClass = "inline-block py-1.5 text-white/75 transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#051320] text-white">
      <div className="shell grid gap-x-8 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.75fr_1.1fr_1.15fr_1.2fr] lg:py-20">
        <div className="sm:max-lg:col-span-2">
          <SectionLink section="home" aria-label={`${site.name}, home`} className="inline-block">
            <Logo />
          </SectionLink>
          <p className="mt-6 max-w-xs leading-relaxed text-white/75">
            Chauffeur-driven Force Urbania and luxury bus rentals for weddings,
            business, family holidays and everything in between.
          </p>
          <ul className="mt-6 flex gap-2">
            {socialLinks.map(({ label, href }) => {
              const Icon = socialIcons[label];
              return (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border border-white/20 text-white/85 transition-colors hover:border-gold hover:bg-gold hover:text-midnight"
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <FooterColumn title="Quick Links">
          {navLinks.map(({ label, id }) => (
            <li key={id}>
              <SectionLink section={id} className={linkClass}>
                {label}
              </SectionLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Our Services">
          {services.map(({ id, name }) => (
            <li key={id}>
              <SectionLink section="services" className={linkClass}>
                {name}
              </SectionLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Popular Destinations">
          {destinations.map(({ id, name }) => (
            <li key={id}>
              <SectionLink section="destinations" className={linkClass}>
                {name}
              </SectionLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact">
          <ContactRow icon={<Phone aria-hidden="true" />}>
            <a href={site.phone.href} className="hover:text-gold">
              {site.phone.label}
            </a>
          </ContactRow>
          <ContactRow icon={<Mail aria-hidden="true" />}>
            <a href={site.email.href} className="break-all hover:text-gold">
              {site.email.label}
            </a>
          </ContactRow>
          <ContactRow icon={<MapPin aria-hidden="true" />}>{site.address}</ContactRow>
        </FooterColumn>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-x-8 gap-y-3 pb-4 pt-6 text-[0.9375rem] text-white/75 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link href="/credits" className={linkClass}>
                Photo Credits
              </Link>
            </li>
          </ul>
        </div>
        <p className="shell pb-8 text-sm leading-relaxed text-white/65">
          Force Urbania is a product of Force Motors Limited. {site.name} is an
          independent rental service and is not affiliated with the manufacturer.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-xl">{title}</h2>
      <ul className="mt-4">{children}</ul>
    </div>
  );
}

function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex gap-3 py-1.5 text-white/75 [&>svg]:mt-0.5 [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:stroke-[1.5] [&>svg]:text-gold">
      {icon}
      <span>{children}</span>
    </li>
  );
}
