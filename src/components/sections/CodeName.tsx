import { Kicker } from "../SectionHeading";
import { EnquiryLink } from "../EnquiryLink";
import { ArrowIcon, buttonStyles } from "../Button";
import { CodeNameTeasers } from "../CodeNameTeasers";

/** Code Name section (Website Corrections, 29/11/2026), with our code-name teasers on a loop (Website Corrections 2). */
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

        <div className="lg:col-span-4 lg:col-start-9">
          <CodeNameTeasers />
        </div>
      </div>
    </section>
  );
}
