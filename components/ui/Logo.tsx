interface LogoProps {
  className?: string;
}

/** A "U" that doubles as a road running to the horizon. */
export function LogoMark({ className = "size-10" }: LogoProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="23" stroke="currentColor" strokeOpacity="0.45" />
      <path
        d="M14.500 13v13.500c0 5.500 4 9.500 9.500 9.500s9.500-4 9.500-9.500V13"
        stroke="currentColor"
        strokeWidth="2.750"
        strokeLinecap="round"
      />
      <path
        d="M24 12.500v3.500M24 20v3.500M24 27.500v2.500"
        stroke="currentColor"
        strokeWidth="1.750"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="size-10 shrink-0 text-gold" />
      <span className="flex flex-col whitespace-nowrap text-white">
        <span className="font-display text-[1.375rem] leading-none tracking-[0.14em]">
          URBANIA
        </span>
        <span className="mt-1.5 text-[0.6875rem] font-medium leading-none tracking-[0.19em] text-white/80">
          AND BUS LUXURY
        </span>
      </span>
    </span>
  );
}
