"use client";

import type { ReactNode } from "react";
import { useEnquiry, type EnquiryDraft } from "./Providers";

interface EnquiryButtonProps {
  /** Fields to fill in before scrolling to the form on this page. */
  draft: Partial<EnquiryDraft>;
  className?: string;
  children: ReactNode;
}

export function EnquiryButton({ draft, className = "btn btn-gold", children }: EnquiryButtonProps) {
  const { startEnquiry } = useEnquiry();

  return (
    <button type="button" onClick={() => startEnquiry(draft)} className={className}>
      {children}
    </button>
  );
}
