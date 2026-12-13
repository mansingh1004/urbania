"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { testimonials, type Testimonial } from "@/lib/data";
import { images } from "@/lib/images";
import { Reveal } from "./ui/Reveal";

const total = testimonials.length;

/** `custom` is the direction of travel: 1 for next, -1 for previous. */
const slide: Variants = {
  enter: (step: number) => ({ opacity: 0, x: step * 32 }),
  center: { opacity: 1, x: 0 },
  exit: (step: number) => ({ opacity: 0, x: step * -32 }),
};

export function Testimonials() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const review = testimonials[index];

  function go(step: 1 | -1) {
    setSlide(([current]) => [(current + step + total) % total, step]);
  }

  const control =
    "grid size-12 place-items-center rounded-full border border-midnight/25 text-midnight transition-colors hover:border-midnight hover:bg-midnight hover:text-white";

  return (
    <section aria-labelledby="testimonials-title" className="section-y">
      <div className="shell grid items-center gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-royal lg:aspect-[5/6]">
          <Image
            src={images.seatingCaptain}
            alt="Pair of cream captain seats inside a luxury van"
            fill
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 1000px"
            className="object-cover"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 id="testimonials-title" className="display-lg text-midnight">
            Stories from the road
          </h2>

          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Customer stories"
            className="mt-8 lg:mt-12"
          >
            {/* Hidden copies share the grid cell so the height never jumps. */}
            <div className="grid">
              {testimonials.map((sizer) => (
                <div
                  key={sizer.name}
                  aria-hidden="true"
                  className="invisible col-start-1 row-start-1"
                >
                  <Review review={sizer} />
                </div>
              ))}
              <div className="col-start-1 row-start-1" aria-live="polite">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={review.name}
                    custom={direction}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Review review={review} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous story"
                onClick={() => go(-1)}
                className={control}
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next story"
                onClick={() => go(1)}
                className={control}
              >
                <ArrowRight className="size-5" />
              </button>
              <span className="ml-3 tabular-nums text-charcoal/75">
                {index + 1} of {total}
              </span>
            </div>
            <p className="mt-6 text-[0.9375rem] text-charcoal/75">
              Sample reviews, shown for demonstration.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Review({ review }: { review: Testimonial }) {
  const initials = review.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <figure>
      <div role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-1">
        {Array.from({ length: 5 }, (_, star) => (
          <Star
            key={star}
            aria-hidden="true"
            strokeWidth={1.5}
            className={`size-5 ${
              star < review.rating ? "fill-gold text-gold" : "text-midnight/30"
            }`}
          />
        ))}
      </div>
      <blockquote className="mt-6 font-display text-2xl leading-snug text-midnight sm:text-[1.875rem] sm:leading-[1.35]">
        “{review.quote}”
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-4">
        <span
          aria-hidden="true"
          className="grid size-14 shrink-0 place-items-center rounded-full bg-midnight font-display text-lg text-gold"
        >
          {initials}
        </span>
        <span>
          <span className="block font-semibold text-midnight">{review.name}</span>
          <span className="block text-charcoal/75">{review.trip}</span>
        </span>
      </figcaption>
    </figure>
  );
}
