import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, buttonStyles } from "../Button";
import { EnquiryLink } from "../EnquiryLink";
import { HeroSlideshow } from "../HeroSlideshow";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-midnight text-white">
      {/* Atmosphere: architectural planes and a single cobalt glow */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/images/architecture/abstract-planes.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.07] mix-blend-screen"
        />
      </div>

      {/*
        One screen on laptops and desktops: the section is exactly the viewport tall, the headline scales
        with the smaller of width and height, and the slideshow's height is tied to the viewport.
      */}
      <div className="container-fq grid gap-8 pb-10 pt-24 md:gap-10 md:pt-28 lg:h-[100svh] lg:min-h-[38rem] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-8 lg:pt-24">
        <div className="lg:col-span-7">
          <p className="anim-rise mb-4 max-w-md text-[0.95rem] leading-relaxed text-ice/70 md:mb-5" style={{ animationDelay: "0ms" }}>
            Strategic growth partners for real estate developers. The transformation vertical of Brim First, based in Bengaluru.
          </p>
          <h1 id="hero-title" className="display-xl text-[clamp(2.4rem,min(6vw,8.5svh),6.25rem)]">
            <span className="anim-rise block" style={{ animationDelay: "60ms" }}>
              Projects into brands.
            </span>
            <span className="anim-rise block text-ice/55" style={{ animationDelay: "120ms" }}>
              Brands into destinations.
            </span>
          </h1>
          <p
            className="anim-rise mt-5 max-w-xl text-lg font-medium leading-relaxed text-ice/90 md:mt-6 md:text-[1.35rem] md:leading-[1.6]"
            style={{ animationDelay: "180ms" }}
          >
            We don’t sell properties. We sit alongside your leadership team and take ownership of a project’s
            journey, from land and feasibility to launch, sales and sold out.
          </p>
          <div className="anim-rise mt-6 flex flex-wrap gap-3 md:mt-8" style={{ animationDelay: "240ms" }}>
            <EnquiryLink type="developer" className={buttonStyles.primary}>
              Discuss your project
              <ArrowIcon />
            </EnquiryLink>
            <Link href="/#work" className={buttonStyles.ghostDark}>
              See our work
            </Link>
          </div>
        </div>

        <div className="anim-reveal lg:col-span-5" style={{ animationDelay: "120ms" }}>
          <HeroSlideshow />
        </div>
      </div>
    </section>
  );
}
