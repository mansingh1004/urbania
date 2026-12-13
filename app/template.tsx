"use client";

import { motion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

let hasLoadedOnce = false;

/**
 * Fades pages in on client navigation. The first load is skipped so the
 * server-rendered hero is visible before JavaScript arrives.
 */
export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => {
    hasLoadedOnce = true;
  }, []);

  return (
    <motion.div
      initial={hasLoadedOnce ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
