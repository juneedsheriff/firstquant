import Image from "next/image";
import { achievements, projects } from "@/lib/content";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";

/** Project logo in place of its name (Website Corrections, 29/11/2026); falls back to the name. */
function ProjectMark({ name, onBlue = false }: { name: string; onBlue?: boolean }) {
  const logo = projects.find((p) => p.name === name)?.logo;
  if (!logo) return <p className={`text-sm ${onBlue ? "text-white/75" : "text-steel"}`}>{name}</p>;
  return onBlue ? (
    <span className="flex h-20 w-fit items-center rounded-xl bg-[#fff] px-3 py-2">
      <Image src={logo.src} alt={name} width={logo.w} height={logo.h} className="h-16 w-auto object-contain" />
    </span>
  ) : (
    <Image src={logo.src} alt={name} width={logo.w} height={logo.h} className="h-12 w-auto object-contain" />
  );
}

export function Achievements() {
  const [hero, ...rest] = achievements;
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="bg-mist py-16 md:py-24 lg:py-36">
      <div className="container-fq">
        <SectionHeading
          kicker="achievements"
          id="achievements-title"
          title="Achievements measured in absorption and price"
          intro="We judge our work the way a developer’s board does: how fast inventory moves, and how much value each unit captures along the way."
        />

        <div className="mt-10 md:mt-16 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-12">
          <Reveal className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-cobalt p-8 text-white md:col-span-2 md:p-12 lg:col-span-5 lg:row-span-2">
            <ProjectMark name={hero.project} onBlue />
            <div className="mt-14 md:mt-24">
              <p className="font-display text-[clamp(4.5rem,7.5vw,7.5rem)] font-semibold tabular-nums leading-none tracking-[-0.03em] [font-stretch:108%]">
                {hero.value}
              </p>
              <p className="mt-4 max-w-xs text-xl">{hero.label}</p>
            </div>
          </Reveal>
          {rest.map((a, i) => (
            <Reveal
              key={a.label}
              delay={i * 70}
              className={`flex flex-col justify-between rounded-2xl bg-white p-7 md:p-9 ${i < 2 ? "lg:col-span-7" : "lg:col-span-4"} ${i === 4 ? "md:col-span-2 lg:col-span-4" : ""}`}
            >
              <ProjectMark name={a.project} />
              <div className="mt-10">
                <p className="font-display text-3xl font-semibold tabular-nums tracking-tight text-ink [font-stretch:115%] md:text-4xl">{a.value}</p>
                <p className="mt-2 text-steel">{a.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
