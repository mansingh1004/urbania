"use client";

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { Armchair, ArrowRight, BusFront, ShieldCheck, UserRoundCheck } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { images } from "@/lib/images";
import { SectionLink } from "./ui/SectionLink";

const trustPoints = [
  { icon: BusFront, label: "Premium Luxury Fleet" },
  { icon: UserRoundCheck, label: "Professional Chauffeurs" },
  { icon: Armchair, label: "Comfortable Group Travel" },
  { icon: ShieldCheck, label: "Safe & Reliable Journeys" },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative isolate flex min-h-[max(42rem,100svh)] flex-col overflow-hidden bg-midnight text-white lg:min-h-[max(46rem,100svh)]"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        style={{ y: reduceMotion ? 0 : imageY }}
      >
        <Image
          src={images.hero}
          alt="Black luxury van with its headlights on, parked above the Sahyadri hills at dusk"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1024px) 180vh, 100vw"
          className="object-cover object-[94%_center] lg:object-[100%_60%]"
        />
      </motion.div>
      {/* Legibility scrims: one for the navbar, one behind the copy. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(7_24_39/0.82),rgb(7_24_39/0.5)_45%,rgb(7_24_39/0.1)_62%,rgb(7_24_39/0.85)_84%,#071827)] lg:bg-[linear-gradient(to_bottom,rgb(7_24_39/0.72),transparent_24%,transparent_68%,rgb(7_24_39/0.9)_92%),linear-gradient(to_right,rgb(7_24_39/0.82),rgb(7_24_39/0.5)_34%,transparent_62%)]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="shell flex flex-1 flex-col pb-12 pt-28 lg:pb-14 lg:pt-32"
      >
        <div className="lg:my-auto">
          <motion.h1
            data-reveal
            variants={item}
            className="font-display text-[clamp(2.875rem,1.75rem+3.9vw,5.5rem)] leading-[1.02] tracking-[-0.015em]"
          >
            Travel Beyond
            <br />
            Ordinary
          </motion.h1>
          <motion.p
            data-reveal
            variants={item}
            className="mt-5 max-w-md text-lg leading-relaxed text-white/90 lg:mt-7 lg:text-xl lg:leading-relaxed"
          >
            Experience Luxury, Comfort &amp; Freedom with Premium Force Urbania
            Rentals.
          </motion.p>
          <motion.div
            data-reveal
            variants={item}
            className="mt-8 flex flex-wrap gap-3 lg:mt-10"
          >
            <SectionLink section="fleet" className="btn btn-gold">
              Explore Our Fleet
              <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </SectionLink>
            <SectionLink section="enquiry-form" className="btn btn-ghost backdrop-blur-sm">
              Book Your Journey
            </SectionLink>
          </motion.div>
        </div>

        <motion.ul
          data-reveal
          variants={item}
          className="mt-auto grid grid-cols-2 gap-x-6 gap-y-4 pt-10 lg:mt-0 lg:flex lg:justify-between lg:pt-0"
        >
          {trustPoints.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 text-[0.9375rem] leading-snug text-white/90"
            >
              <Icon className="size-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              {label}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
