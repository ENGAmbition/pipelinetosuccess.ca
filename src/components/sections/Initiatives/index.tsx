import { FC, JSX } from "react";
import TrophyIcon from "../../icons/TrophyIcon";
import Image from "next/image";
import NetworkIcon from "../../icons/NetworkIcon";
import { GradientText } from "@/components/ui/GradientText";
import { Button, Link } from "@nextui-org/react";
import { PipelineButton } from "@/components/ui/PipelineButton";

const InitiativesSection: FC = (): JSX.Element => {
  return (
    <section
      id="initiatives"
      className="relative z-10 flex w-full flex-col items-center gap-12 bg-brand-neutral-50 p-12 py-20"
    >
      <div className="flex w-full flex-col items-center gap-2 text-center">
        <h3 className="text-xs text-brand-neutral-600">Initiatives</h3>
        <h2 className="text-4xl font-bold text-black">
          Expanding Horizons: Our <GradientText>Initiatives</GradientText>
        </h2>
        <p className="mt-1 max-w-2xl text-brand-neutral-600">
          Explore our specialized initiatives that seamlessly connect academic
          learning with real-world application, preparing you for professional
          excellence.
        </p>
      </div>

      <div className="flex flex-col items-center justify-items-center gap-12 pb-4 md:flex-row md:pb-12 lg:mt-16">
        <Link
          href="https://vimeo.com/886927838/6ffa00fe48"
          className="w-full max-w-lg rounded-xl bg-gradient-to-l from-brand-neutral-950 via-[#3988F7] via-30% to-[#52CEE7] p-px duration-500 ease-in-out hover:scale-105 sm:w-[500px]"
        >
          <div className="relative left-px top-px flex flex-col items-start gap-y-2 rounded-xl bg-brand-neutral-50 p-8">
            <div className="flex flex-row items-center">
              <h1 className="pr-4 text-center text-xl font-semibold lg:text-2xl">
                Pipeline Workshops
              </h1>
              <NetworkIcon />
            </div>

            <p className="pt-2 text-brand-neutral-600 md:text-lg">
              Introductory Anki Workshop
            </p>

            <Image
              src="/images/initiatives/workshop.webp"
              className="pt-2"
              width={500}
              height={500}
              alt="Workshop Image"
            />
          </div>
        </Link>

        <div className="w-full max-w-sm rounded-xl bg-gradient-to-bl from-[#52CEE7] via-40% to-[#52CEE7] p-px">
          <div className="relative bottom-px right-px flex flex-col items-center justify-start rounded-xl bg-brand-neutral-50 p-8">
            <TrophyIcon />

            <h1 className="m-4 text-center text-xl font-semibold md:text-2xl">
              Upcoming Initiatives
            </h1>

            <p className="text-center text-brand-neutral-400 md:text-lg">
              We plan to host academic contests, to encourage scholarship in the
              basic sciences and recognize academic excellence at the University
              of Guelph. COMING WINTER 2024
            </p>

            <PipelineButton className="mt-8 bg-brand-neutral-600 text-white">
              Coming Winter 2024
            </PipelineButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InitiativesSection;
