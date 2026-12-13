"use client";

import { MotionConfig } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { findVisible } from "@/lib/findVisible";

export interface EnquiryDraft {
  fullName: string;
  mobile: string;
  email: string;
  pickup: string;
  destination: string;
  travelDate: string;
  message: string;
  /** What the visitor was looking at when they chose to book. */
  interest: string;
}

const emptyDraft: EnquiryDraft = {
  fullName: "",
  mobile: "",
  email: "",
  pickup: "",
  destination: "",
  travelDate: "",
  message: "",
  interest: "",
};

interface EnquiryContextValue {
  draft: EnquiryDraft;
  updateDraft: (changes: Partial<EnquiryDraft>) => void;
  resetDraft: () => void;
  /** Prefill the contact form and take the visitor to it. */
  startEnquiry: (changes?: Partial<EnquiryDraft>) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside <Providers>");
  return value;
}

export function Providers({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(emptyDraft);

  const updateDraft = useCallback((changes: Partial<EnquiryDraft>) => {
    setDraft((current) => ({ ...current, ...changes }));
  }, []);

  const resetDraft = useCallback(() => setDraft(emptyDraft), []);

  const startEnquiry = useCallback(
    (changes: Partial<EnquiryDraft> = {}) => {
      updateDraft(changes);
      // Wait for any open dialog to unmount and release the scroll lock.
      window.setTimeout(() => {
        findVisible("enquiry-form")?.scrollIntoView();
        findVisible("fullName")?.focus({ preventScroll: true });
      }, 60);
    },
    [updateDraft],
  );

  const value = useMemo(
    () => ({ draft, updateDraft, resetDraft, startEnquiry }),
    [draft, updateDraft, resetDraft, startEnquiry],
  );

  return (
    <EnquiryContext value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </EnquiryContext>
  );
}
