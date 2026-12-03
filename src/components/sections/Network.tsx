import { CheckIcon } from "../icons";
import Image from "next/image";
import { channelPartner, leadershipExperience } from "@/lib/content";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { EnquiryLink } from "../EnquiryLink";
import { ArrowIcon } from "../Button";

export function Network() {
  return (
    <section id="network" aria-labelledby="network-title" className="bg-white py-16 md:py-24 lg:py-36">
      <div className="container-fq">
        <SectionHeading
          kicker="network"
          id="network-title"
          title="Developer and channel partner network"
          intro="We work with a small number of developers at a time, and with the channel partners who help their projects reach the right buyers."
        />

        <div className="mt-10 md:mt-16 grid gap-6 lg:mt-20 lg:grid-cols-12">
          {/* Client logos live in the strip below the hero, so this card covers the leadership's track record only. */}
          <Reveal className="flex flex-col rounded-2xl bg-mist p-8 md:p-12 lg:col-span-7">
            <h3 className="text-xl font-semibold text-ink">Our leadership’s experience spans</h3>
            {/* Builder logos on white tiles, so they read clearly on the blue section. */}
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
              {leadershipExperience.map((b) => (
                <li key={b.name} className="grid h-24 place-items-center rounded-xl bg-[#fff] px-5 py-4 md:h-28">
                  <Image src={b.logo.src} alt={b.name} width={b.logo.w} height={b.logo.h} className="max-h-full w-auto max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="relative flex flex-col overflow-hidden rounded-2xl bg-cobalt p-8 text-white md:p-12 lg:col-span-5">
            <h3 className="display-md relative">{channelPartner.title}</h3>
            <p className="relative mt-4 leading-relaxed text-white/80">{channelPartner.body}</p>
            <ul className="relative mt-8 space-y-4">
              {channelPartner.benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/15">
                    <CheckIcon />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="relative mt-auto pt-10">
              <EnquiryLink
                type="channel"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-cobalt transition-colors hover:bg-midnight hover:text-white"
              >
                Become a channel partner
                <ArrowIcon />
              </EnquiryLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
