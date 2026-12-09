"use client";

import { Children, useEffect, useRef, useState } from "react";

/** Horizontal scroller, one project per slide, with arrows and dots. Swipe and trackpad scrolling work too. */
export function AchievementsScroller({ labels, children }: { labels: string[]; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = Children.count(children);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + count) % count;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIndex(next);
    el.scrollTo({ left: next * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
  };

  const arrow = "grid size-11 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-cobalt hover:text-cobalt";

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Achievements by project">
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child, i) => (
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`${labels[i]} (${i + 1} of ${count})`}
            className="w-full shrink-0 snap-start"
          >
            {child}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {labels.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => go(i)}
              aria-current={i === index ? "true" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                i === index ? "bg-cobalt text-white" : "bg-white text-steel hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous project" className={arrow}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next project" className={arrow}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
