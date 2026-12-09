import Image from "next/image";
import { clientLogos } from "@/lib/content";

/** Logos of the developers and brands we've worked with, sliding continuously below the hero. */
export function ClientLogos() {
  // Two identical sets: the track slides right by exactly one set, then repeats without a jump.
  const sets = [0, 1];
  return (
    <section aria-label="Brands we have transformed" className="logo-strip border-b border-ink/10 bg-white">
      <div className="container-fq flex flex-col gap-5 py-8 md:flex-row md:items-center md:gap-10 md:py-10">
        <p className="shrink-0 text-sm font-semibold text-steel md:w-40 md:leading-snug">Brands we have transformed</p>

        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="anim-logos flex w-max">
            {sets.map((set) => (
              <ul key={set} aria-hidden={set === 1 ? true : undefined} className="flex shrink-0 items-center gap-14 pr-14 md:gap-20 md:pr-20">
                {clientLogos.map((logo) => (
                  <li
                    key={logo.name}
                    // Compact marks get more height so they balance against wide wordmarks.
                    className={`flex shrink-0 items-center justify-center ${
                      logo.big ? "h-20 w-40 md:h-24 md:w-52" : logo.tall ? "h-16 w-36 md:h-[4.5rem] md:w-44" : "h-12 w-36 md:h-14 md:w-44"
                    }`}
                  >
                    <Image
                      src={logo.src}
                      alt={set === 1 ? "" : logo.name}
                      width={logo.w}
                      height={logo.h}
                      sizes="208px"
                      // Small files; load up front so logos never pop in mid-slide.
                      loading="eager"
                      className={`max-h-full w-auto max-w-full object-contain ${logo.big ? "h-full" : ""}`}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
