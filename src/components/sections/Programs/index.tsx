import { PipelineButton } from "@/components/ui/PipelineButton";
import { GradientText } from "@/components/ui/GradientText";
import Image from "next/image";
import { FC, JSX } from "react";
import { Link } from "@nextui-org/react";

const ProgramsSection: FC = (): JSX.Element => {
  return (
    <section
      id="programs"
      className="relative z-10 flex w-full flex-col items-center justify-center bg-brand-neutral-50 p-12 py-20"
    >
      <div className="flex w-full flex-col items-center gap-2 text-center">
        <h3 className="text-xs text-brand-neutral-600">Programs</h3>
        <h2 className="text-4xl font-bold text-black">
          Explore Our <GradientText>Programs!</GradientText>
        </h2>
        <p className="w-full max-w-xl text-brand-neutral-600">
          Discover the possibilities within our exclusive PIPELINE programs,
          each tailored to bridge the gap between academic theory and
          professional practice.
        </p>
      </div>

      <div className="mt-12 flex w-full flex-col justify-center gap-10 lg:mt-16">
        {/**
         * MCAT Mastery Sessions at Guelph
         */}
        <div className="flex w-full flex-col gap-8 p-4 md:flex-row">
          <Image
            src="/images/programs/MCAT.webp"
            width={489}
            height={300}
            alt="MCAT Image"
            className="w-3/4 max-w-lg sm:w-full"
          />
          <div className="flex w-full flex-initial flex-col gap-6">
            <h1 className="text-2xl font-bold text-black">
              MCAT Mastery Sessions at Guelph
            </h1>
            <p className="w-full max-w-xl text-base text-brand-neutral-600">
              Begin MCAT prep early at MCAT@Guelph! Our current leads are
              content experts or high achievers on the MCAT (90+ percentile,
              including a top scorer). Each session costs only $2. Check our{" "}
              <GradientText>schedule</GradientText> for Upcoming sessions.
            </p>

            <PipelineButton
              buttonVariant="gradient"
              className="w-full md:w-fit"
              as={Link}
              href="https://outlook.office365.com/calendar/published/334e6ba9dc4241819891f504a37fd0df@uoguelph.ca/0bc77d83ad244821a535d8b337589b3017848355439264485850/calendar.html"
            >
              See upcoming sessions
            </PipelineButton>
          </div>
        </div>

        <hr className="border-brand-neutral-100 border-t-2" />

        {/**
         * Pipeline to Clinical Experience
         */}
        <div className="flex w-full flex-col gap-8 p-4 md:flex-row">
          <Image
            src="/images/programs/clinical_experience.webp"
            width={489}
            height={300}
            alt="Clinical Experience Image"
            className="w-3/4 max-w-lg sm:w-full"
          />

          <div className="flex w-full max-w-2xl flex-initial flex-col gap-6">
            <h1 className="text-2xl font-bold text-black">
              Pipeline to Clinical Experience
            </h1>
            <p className="w-full max-w-xl text-base text-brand-neutral-600">
              We connect students to volunteer opportunities in local healthcare
              clinics in Guelph. Volunteers get training and experience with
              entry-level clinical tasks, and learn about the day-to-day
              operation of a healthcare clinic.
            </p>

            <PipelineButton
              buttonVariant="gradient"
              className="w-full md:w-fit"
              as={Link}
              href="https://forms.gle/J3UKwbb9aCTdyxDM9"
            >
              Apply Now
            </PipelineButton>
          </div>
        </div>

        <hr className="border-brand-neutral-100 border-t-2" />

        {/**
         * Pipeline to Research
         */}
        <div className="flex w-full flex-col gap-8 p-4 md:flex-row">
          <Image
            src="/images/programs/pipeline_research.webp"
            width={489}
            height={300}
            alt="Pipeline Research Image"
            className="w-3/4 max-w-lg sm:w-full"
          />

          <div className="flex w-full max-w-2xl flex-initial flex-col gap-6">
            <h1 className="text-2xl font-bold text-black">
              Pipeline to Research
            </h1>
            <p className="text-base text-brand-neutral-600">
              We link first and second year students to research opportunities
              in various departments, aiming to provide early research
              experience and exposure in their university career.
            </p>
            <PipelineButton
              buttonVariant="gradient"
              className="w-full md:w-fit"
              as={Link}
              href="https://forms.gle/FQSGmBqrso1DRoNK7"
            >
              Apply Now
            </PipelineButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
