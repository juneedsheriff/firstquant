import Image from "next/image";
import Link from "next/link";
import { Kicker } from "../SectionHeading";
import { EnquiryLink } from "../EnquiryLink";
import { ArrowIcon, buttonStyles } from "../Button";

/** Code Name section (Website Corrections, 29/11/2026), with Euphoria in the East's code name as the example. */
export function CodeName() {
  return (
    <section id="code-name" aria-labelledby="code-name-title" className="bg-midnight py-16 text-white md:py-24">
      <div className="container-fq grid items-center gap-10 md:gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Kicker section="codeName" tone="dark" className="mb-6" />
          <h2 id="code-name-title" className="display-lg">
            A powerful project deserves a powerful code name.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ice/85 md:text-xl">
            Create an identity that builds curiosity, captures attention and sets the stage for your project’s journey.
          </p>
          <p className="mt-4 text-lg font-bold md:text-xl">Get a powerful code name for your project.</p>
          <div className="mt-8">
            <EnquiryLink type="developer" className={buttonStyles.primary}>
              Get your project code name <ArrowIcon />
            </EnquiryLink>
          </div>
        </div>

        <figure className="lg:col-span-4 lg:col-start-9">
          <Link href="/work/sowparnika-euphoria-in-the-east" className="group block">
            <div className="relative mx-auto aspect-[445/632] max-h-[30rem] overflow-hidden rounded-2xl">
              <Image
                src="/images/hero/euphoria-in-the-east.jpg"
                alt="#CODENAME The New Whitefield is rising: the code-name campaign for Euphoria in the East"
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-ice/75">
              <span className="font-semibold text-white">“The New Whitefield is Rising.”</span> Our code name for
              Euphoria in the East was later reflected in several developers’ communication across the corridor.{" "}
              <span className="font-semibold text-white underline-offset-4 group-hover:underline">See the project</span>
            </figcaption>
          </Link>
        </figure>
      </div>
    </section>
  );
}
