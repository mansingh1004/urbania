/** Brand and contact details, used by every call, WhatsApp and email link. */
export const site = {
  name: "Urbania and Bus Luxury",
  description:
    "Premium Force Urbania and luxury bus rentals with professional chauffeurs for weddings, corporate travel, airport transfers and outstation journeys.",
  phone: { label: "+91 99180 01088", href: "tel:+919918001088" },
  email: {
    label: "nepaltours.travels@gmail.com",
    href: "mailto:nepaltours.travels@gmail.com",
  },
  address: "Head Office, Opp. Gate No. 1, Railway Station, Gorakhpur (U.P.) - 273001",
  hours: "Open 24 hours, every day",
  whatsapp: "919918001088",
  copyrightYear: 2026,
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Our Fleet", id: "fleet" },
  { label: "Services", id: "services" },
  { label: "Destinations", id: "destinations" },
  { label: "Routes", id: "routes" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact Us", id: "contact" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"];

/** Placeholders: these open each network's homepage until real profiles are added. */
export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
] as const;
