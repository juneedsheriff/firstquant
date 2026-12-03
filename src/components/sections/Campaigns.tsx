import Image from "next/image";
import Link from "next/link";
import { clientLogos, projects, type Project } from "@/lib/content";
import { SectionHeading } from "../SectionHeading";
import { ArrowIcon } from "../Button";

/** Project pages that already appear under Projects, so they are not repeated here. */
const SHOWN_AS_PROJECTS = new Set(["mantri-serenity-infinity"]);

/** Developer name in the project data → name used for its logo in the brand strip. */
const LOGO_NAME: Record<string, string> = { ELV: "ELV Projects" };

/** Brands in the order the corrections list them; any other developer follows. */
const BRAND_ORDER = ["Sowparnika Projects", "Mantri Developers", "Axis Capstone", "ELV"];

/** "Campaigns that convert" (Website Corrections, 29/11/2026): every campaign, grouped by brand under its logo. */
export function Campaigns() {
  const campaigns = projects.filter((p) => p.type === "Campaign" && !SHOWN_AS_PROJECTS.has(p.slug));
  const brands = [...new Set(campaigns.map((p) => p.developer))].sort((a, b) => {
    const ia = BRAND_ORDER.indexOf(a);
    const ib = BRAND_ORDER.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="bg-mist py-16 md:py-24 lg:py-36">
      <div className="container-fq">
        <SectionHeading
          kicker="campaigns"
          id="campaigns-title"
          title="Campaigns that convert. Ideas into impact."
          intro="A campaign is more than a creative idea. It is a strategic business move."
        />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-steel">
          At First Quant, we build campaigns that capture attention, create market demand and move customers towards
          decisions. Every insight, message, medium and investment is designed to serve a commercial objective, turning
          brand visibility into qualified demand and marketing efforts into measurable ROI.
        </p>

        <div className="mt-10 space-y-12 md:mt-16 md:space-y-16">
          {brands.map((brand) => {
            const logo = clientLogos.find((l) => l.name === (LOGO_NAME[brand] ?? brand));
            const items = campaigns.filter((p) => p.developer === brand);
            return (
              <div key={brand}>
                <div className="flex items-center justify-between gap-6 border-b border-ink/10 pb-4">
                  <h3 className="flex items-center gap-4">
                    {logo ? (
                      // Fixed logo height inside a flex chip: a percentage height in a grid cell let tall marks spill out.
                      <span className="flex h-16 items-center rounded-xl bg-[#fff] px-4 py-2">
                        <Image
                          src={logo.src}
                          alt={brand}
                          width={logo.w}
                          height={logo.h}
                          className="h-12 w-auto max-w-[9rem] object-contain"
                        />
                      </span>
                    ) : (
                      <span className="font-display text-2xl font-semibold text-ink [font-stretch:112%]">{brand}</span>
                    )}
                  </h3>
                  <p className="text-sm text-steel">
                    {items.length} {items.length === 1 ? "campaign" : "campaigns"}
                  </p>
                </div>
                <ul className="mt-6 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <CampaignCard project={p} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CampaignCard({ project: p }: { project: Project }) {
  return (
    <Link href={`/work/${p.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white">
        <Image src={p.image} alt={`${p.name} campaign for ${p.developer}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
      </div>
      <p className="mt-3 font-display text-base font-semibold leading-snug text-ink [font-stretch:112%] transition-colors group-hover:text-cobalt md:text-lg">
        {p.name}
      </p>
      <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt">
        View campaign <ArrowIcon />
      </span>
    </Link>
  );
}
