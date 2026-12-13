"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useLayoutEffect, useRef, type ReactNode } from "react";

interface ModalProps {
  label: string;
  onClose: () => void;
  children: ReactNode;
  /** "sheet" is a content panel, "compact" a smaller one, "stage" a full-bleed media viewer. */
  variant?: "sheet" | "compact" | "stage";
}

/**
 * Built on the native dialog element, which provides the focus trap, inert
 * background and Escape handling. Mount it to open, unmount it to close.
 */
export function Modal({ label, onClose, children, variant = "sheet" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const stage = variant === "stage";

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={
        stage
          ? "m-0 h-dvh max-h-none w-screen max-w-none bg-[#040e17]/95 p-0 text-white"
          : `m-auto max-h-[92dvh] max-w-none overflow-y-auto overscroll-contain rounded-3xl bg-ivory p-0 text-charcoal ${
              variant === "compact"
                ? "w-[min(50rem,calc(100vw-1.5rem))]"
                : "w-[min(68rem,calc(100vw-1.5rem))]"
            }`
      }
    >
      <motion.div
        initial={{ opacity: 0, y: stage ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={stage ? "h-full" : ""}
      >
        {children}
      </motion.div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="fixed right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-white/25 bg-midnight/85 text-white transition-colors hover:bg-royal sm:absolute"
      >
        <X className="size-5" />
      </button>
    </dialog>
  );
}
