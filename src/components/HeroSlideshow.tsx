"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/content";

const INTERVAL_MS = 5000;

/**
 * The hero's looping project elevations (renders taken from each brochure), with the project's
 * logo placed on the image. Pauses on hover and for reduced motion.
 */
export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const slide = heroSlides[index];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        className="relative h-[clamp(14rem,44svh,34rem)] overflow-hidden rounded-xl bg-midnight-2 sm:rounded-2xl lg:h-[clamp(18rem,calc(100svh-18rem),38rem)]"
      >
        {heroSlides.map((s, i) => (
          <div
            key={s.image}
            aria-hidden={i === index ? undefined : true}
            className={`absolute inset-0 transition-opacity duration-700 ease-[var(--ease-out-expo)] ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className={`object-cover transition-transform duration-[6000ms] ease-out motion-reduce:transition-none ${i === index ? "scale-105" : "scale-100"}`}
            />
            {/* The project's logo sits on the render, on its own brand colour. */}
            <span
              className="absolute bottom-3 left-3 flex items-center rounded-lg px-3 py-2 shadow-[0_6px_20px_rgb(0_0_0/0.25)] sm:bottom-4 sm:left-4 md:px-4 md:py-3"
              style={{ backgroundColor: s.logo.bg ?? "#fff" }}
            >
              <Image
                src={s.logo.src}
                alt={`${s.project} logo`}
                width={s.logo.w}
                height={s.logo.h}
                sizes="13rem"
                className="h-12 w-auto max-w-[9rem] object-contain sm:h-14 md:h-16 md:max-w-[12rem]"
              />
            </span>
          </div>
        ))}
      </div>

      {/* Caption: changes with the slide. Life on the Green carries the headline result. */}
      <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/15 pt-4" aria-live="polite">
        <Link href={slide.href} className="group flex min-w-0 items-center gap-4">
          {slide.stat ? (
            <span className="min-w-0">
              {slide.stat.kicker ? (
                <span className="block text-xs font-semibold uppercase tracking-wide text-ice/70">{slide.stat.kicker}</span>
              ) : null}
              <span className="block text-base font-bold leading-snug text-white md:text-lg">
                <span className="font-display text-2xl tabular-nums [font-stretch:115%] md:text-3xl">{slide.stat.value}</span>{" "}
                {slide.stat.label}
              </span>
              <span className="mt-0.5 inline-block text-sm font-semibold uppercase tracking-wide text-signal underline-offset-4 group-hover:underline">
                Explore the case study
              </span>
            </span>
          ) : (
            <span className="min-w-0">
              <span className="block font-display text-xl font-semibold leading-snug text-white [font-stretch:112%] md:text-2xl">{slide.project}</span>
              <span className="mt-0.5 block text-sm text-ice/75">
                {slide.developer} <span aria-hidden="true">·</span>{" "}
                <span className="font-semibold text-white underline-offset-4 group-hover:underline">View the project</span>
              </span>
            </span>
          )}
        </Link>

        <div className="flex shrink-0 gap-1.5">
          {heroSlides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${s.project}`}
              aria-current={i === index ? "true" : undefined}
              className="grid h-6 place-items-center"
            >
              <span className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === index ? "w-6 bg-signal" : "w-1.5 bg-white/35 hover:bg-white/70"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
