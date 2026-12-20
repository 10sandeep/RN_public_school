"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/hero-students.jpg",
    alt: "Smiling students in school uniform waving at the camera",
    position: "object-[60%_70%] md:object-[50%_62%]",
  },
  {
    src: "/images/classroom.jpg",
    alt: "Students learning in a classroom",
    position: "object-center",
  },
  {
    src: "/images/science-laboratory.jpg",
    alt: "Students working in the science laboratory",
    position: "object-center",
  },
  {
    src: "/images/library.jpg",
    alt: "Students reading in the school library",
    position: "object-center",
  },
  {
    src: "/images/yoga.jpg",
    alt: "Students practising yoga",
    position: "object-center",
  },
];

const INTERVAL = 5000;

/** Hero photos that slide sideways every few seconds. Dots and swipe-free:
 * pauses on hover/focus, and stays still for reduced-motion users. */
export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setTimeout(
      () => setIndex((current) => (current + 1) % slides.length),
      INTERVAL,
    );
    return () => clearTimeout(timer);
  }, [index, paused, reduced]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="School photos"
      className="relative h-[64vw] overflow-hidden md:h-[calc(100%-84px)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="flex h-full transition-transform duration-700 ease-in-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
        aria-live={paused || reduced ? "polite" : "off"}
      >
        {slides.map(({ src, alt, position }, i) => (
          <div
            key={src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== index}
            className="relative h-full w-full shrink-0"
          >
            <Image
              src={src}
              alt={alt}
              fill
              preload={i === 0}
              sizes="(max-width: 767px) 134vw, (max-width: 1600px) 1600px, 100vw"
              className={`object-cover ${position}`}
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-3 z-1 flex justify-center gap-2 md:bottom-4">
        {slides.map(({ src }, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-2.5 cursor-pointer rounded-full transition-all ${
              i === index ? "w-7 bg-sun" : "w-2.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
