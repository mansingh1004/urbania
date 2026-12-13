/**
 * Brand and contact details. Every phone number, email and address here is a
 * placeholder. Replace them before launch.
 */
export const site = {
  name: "Urbania Luxury Travels",
  description:
    "Premium Force Urbania and luxury bus rentals with professional chauffeurs for weddings, corporate travel, airport transfers and outstation journeys.",
  phone: { label: "+91 00000 00000", href: "tel:+910000000000" },
  email: { label: "bookings@example.com", href: "mailto:bookings@example.com" },
  address: "Your office address, Mumbai, Maharashtra",
  hours: "Open 24 hours, every day",
  whatsapp: "910000000000",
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
  { label: "Gallery", id: "gallery" },
  { label: "Contact Us", id: "contact" },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
] as const;
