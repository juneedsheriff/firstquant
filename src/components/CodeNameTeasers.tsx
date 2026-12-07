"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { codeNames } from "@/lib/content";

const INTERVAL_MS = 4000;

/** Our code-name teasers on a loop, each linking to its project. Pauses on hover/focus and for reduced motion. */
export function CodeNameTeasers() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % codeNames.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = codeNames[index];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <Link href={current.href} className="group block">
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Our code names"
          className="relative mx-auto aspect-[4/3] overflow-hidden rounded-2xl bg-midnight-2"
        >
          {codeNames.map((c, i) => (
            <Image
              key={c.image}
              src={c.image}
              alt={c.alt}
              aria-hidden={i === index ? undefined : true}
              fill
              sizes="(min-width: 1024px) 30vw, 100vw"
              className={`object-contain transition-opacity duration-700 ease-[var(--ease-out-expo)] ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ice/75" aria-live="polite">
          <span className="font-semibold text-white">“{current.name}.”</span> Our code name for {current.project}.{" "}
          <span className="font-semibold text-white underline-offset-4 group-hover:underline">See the project</span>
        </p>
      </Link>

      <div className="mt-3 flex gap-1.5">
        {codeNames.map((c, i) => (
          <button
            key={c.image}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ${c.name}`}
            aria-current={i === index ? "true" : undefined}
            className="grid h-6 place-items-center"
          >
            <span className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === index ? "w-6 bg-signal" : "w-1.5 bg-white/35 hover:bg-white/70"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
