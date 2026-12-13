"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { galleryItems } from "@/lib/data";
import { Modal } from "./ui/Modal";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const spanClass = {
  big: "col-span-2 row-span-2",
  wide: "col-span-2",
  none: "",
};

const total = galleryItems.length;
const wrap = (index: number) => (index + total) % total;

export function GallerySection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-y bg-midnight text-white">
      <div className="shell">
        <SectionHeading
          tone="dark"
          title="Step inside"
          description="Exteriors, seating, lighting, cabin, dashboard and luggage space. Select any photo for a closer look."
        />

        <ul className="grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] lg:auto-rows-[16rem] lg:grid-cols-4 lg:gap-4">
          {galleryItems.map((item, index) => (
            <li key={item.title} className={spanClass[item.span ?? "none"]}>
              <Reveal delay={(index % 4) * 0.06} fadeOnly className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Open photo: ${item.title}, ${item.category}`}
                  className="group relative block size-full overflow-hidden rounded-2xl bg-royal text-left lg:rounded-3xl"
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes={
                      item.span
                        ? "(max-width: 1024px) 100vw, 640px"
                        : "(max-width: 1024px) 50vw, 420px"
                    }
                    className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(7_24_39/0.85),transparent_50%)]"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 font-medium lg:p-5">
                    {item.category}
                    <Expand
                      aria-hidden="true"
                      strokeWidth={1.6}
                      className="size-5 shrink-0 text-gold transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100"
                    />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[0.9375rem] text-white/70">
          Representative photography. Finishes vary between vehicles.
        </p>
      </div>

      {active !== null && (
        <Modal variant="stage" label="Photo gallery" onClose={() => setActive(null)}>
          <Lightbox index={active} onChange={setActive} />
        </Modal>
      )}
    </section>
  );
}

interface LightboxProps {
  index: number;
  onChange: (index: number) => void;
}

function Lightbox({ index, onChange }: LightboxProps) {
  const item = galleryItems[index];

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") onChange(wrap(index + 1));
      if (event.key === "ArrowLeft") onChange(wrap(index - 1));
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, onChange]);

  const arrow =
    "absolute top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-midnight/80 text-white transition-colors hover:bg-gold hover:text-midnight";

  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1">
        <motion.div
          key={index}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70) onChange(wrap(index + 1));
            if (info.offset.x > 70) onChange(wrap(index - 1));
          }}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 bottom-2 top-20 touch-pan-y sm:inset-x-20"
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            draggable={false}
            sizes="100vw"
            className="select-none object-contain"
          />
        </motion.div>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => onChange(wrap(index - 1))}
          className={`${arrow} left-3 sm:left-5`}
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => onChange(wrap(index + 1))}
          className={`${arrow} right-3 sm:right-5`}
        >
          <ChevronRight className="size-6" />
        </button>
      </div>
      <p aria-live="polite" className="px-5 pb-8 pt-4 text-center">
        <span className="block font-display text-2xl">{item.title}</span>
        <span className="mt-1 block text-white/75">
          {item.category}, photo {index + 1} of {total}
        </span>
      </p>
    </div>
  );
}
