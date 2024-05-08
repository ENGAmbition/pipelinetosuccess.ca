import { FC, JSX } from "react";
import TrophyIcon from "../../icons/TrophyIcon";
import Image from "next/image";
import NetworkIcon from "../../icons/NetworkIcon";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@nextui-org/react";

const InitiativesSection: FC = (): JSX.Element => {
  return (
    <section
      id="initiatives"
      className="relative z-0 flex w-screen flex-col items-center bg-brand-neutral-50 p-12 py-20 text-brand-neutral-600"
    >
      <div className="z-0 flex w-full flex-col items-center gap-1.5 text-center">
        <h3 className="text-xs text-brand-neutral-600">Initiatives</h3>
        <h2 className="text-4xl font-bold text-black">
          Expanding Horizons: Our <GradientText>Initiatives</GradientText>
        </h2>
        <p className="mt-1.5 max-w-2xl">
          Explore our specialized initiatives that seamlessly connect academic
          learning with real-world application, preparing you for professional
          excellence.
        </p>
      </div>

      <div className="mt-12 grid items-center justify-items-center gap-12 pb-4 md:flex-row md:pb-12 lg:mt-16 lg:grid-cols-2">
        <div className="w-full max-w-lg rounded-lg bg-gradient-to-l from-brand-neutral-950 via-[#3988F7] via-30% to-[#52CEE7]  p-[0.8px] sm:w-[500px] ">
          <div className="relative left-[0.8px] top-[0.8px] flex flex-col items-start gap-y-2 rounded-lg bg-brand-neutral-50 p-8">
            <div className="flex flex-row items-center">
              <h1 className="pr-4 text-xl font-semibold lg:text-2xl">
                Pipeline Workshops
              </h1>
              <NetworkIcon />
            </div>

            <p className="text-md pt-2 text-brand-neutral-600 md:text-lg">
              Introductory Anki Workshop
            </p>
            <Image
              src="/images/initiatives/workshop.png"
              className="pt-2"
              width={500}
              height={500}
              alt="Workshop Image"
            />
          </div>
        </div>

        <div className="w-[330px] rounded-lg bg-gradient-to-bl from-[#52CEE7] via-40% to-[#52CEE7]  p-[0.8px] sm:w-[500px]">
          <div className="relative bottom-[0.8px] right-[0.8px] flex flex-col items-center justify-start rounded-lg bg-brand-neutral-50 p-8">
            <TrophyIcon />

            <h1 className="pr-4 pt-4 text-xl font-semibold md:text-2xl">
              Upcoming Initiatives
            </h1>
            <p className="text-md mt-4 max-w-[20rem] text-center text-brand-neutral-400 md:text-lg">
              We plan to host academic contests, to encourage scholarship in the
              basic sciences and recognize academic excellence at the University
              of Guelph. COMING WINTER 2024
            </p>

            <Button className="text-md mt-12 rounded-lg bg-brand-neutral-600 px-6 py-4 text-white">
              Coming Winter 2024
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InitiativesSection;
