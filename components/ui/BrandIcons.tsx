import type { ReactNode } from "react";

/** Lucide no longer ships brand marks, so the few we need live here. */

interface IconProps {
  className?: string;
}

function Glyph({ className = "size-5", children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.750"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M3.500 20.500l1.300-4.600a8.500 8.500 0 1 1 3.300 3.200z" />
      <path d="M8.900 8.200c.3-.7.9-.7 1.200-.1l.7 1.500c.2.4 0 .8-.6 1.400.6 1.300 1.500 2.200 2.800 2.800.6-.6 1-.8 1.400-.6l1.500.7c.6.3.6.9-.1 1.200-2.600 1.400-8.300-4.300-6.900-6.900z" />
    </Glyph>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.200 6.800h.01" />
    </Glyph>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M17 3h-2.500A4.500 4.500 0 0 0 10 7.500V10H7v4h3v7h4v-7h3l1-4h-4V7.500a.5.5 0 0 1 .5-.5H17z" />
    </Glyph>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <rect x="2.500" y="5.500" width="19" height="13" rx="4" />
      <path d="M10.200 9.300v5.400l4.600-2.700z" />
    </Glyph>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M4.500 9.500V20M4.500 5v.01M10 20V9.500M10 14a4.500 4.500 0 0 1 9 0v6" />
    </Glyph>
  );
}
