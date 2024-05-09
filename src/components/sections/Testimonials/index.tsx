import { FC, JSX } from "react";
import BackgroundLineWave from "./BackgroundLineWave";
import Image from "next/image";
import { GradientText } from "@/components/ui/GradientText";

const TestimonialsSection: FC = (): JSX.Element => {
  return (
    <section
      id="testimonials"
      className="relative z-10 flex flex-col items-center justify-center bg-white p-12 py-20 "
    >
      {/** <BackgroundLineWave className="absolute left-0 top-0 -z-10" /> */}

      <div className="z-0 flex w-full flex-col items-center gap-1.5 text-center">
        <h3 className="text-xs text-brand-neutral-600">Testimonials</h3>
        <h2 className="text-4xl font-bold text-black">
          Voices of <GradientText>Success</GradientText>
        </h2>
        <p className="mt-1.5 max-w-2xl text-brand-neutral-600">
          Discover the powerful testimonials from our community, celebrating the
          transformative journey and success our programs inspire.
        </p>
      </div>

      <div className="mt-16 flex w-full flex-col gap-16">
        <div className="flex w-full max-w-2xl gap-4 xl:max-w-4xl">
          <Image
            src="/images/testimonials/profile-1.jpg"
            alt="Profile of User 1"
            className="h-fit w-36 rounded-full"
            width={100}
            height={100}
          />

          <div className="rounded-lg bg-gradient-to-r from-brand-neutral-950 via-[#3988F7] via-30% to-[#52CEE7] p-px">
            <div className="relative left-px top-px rounded-lg bg-white p-4">
              <div className="text-sm text-brand-neutral-600 sm:text-base">
                I had my first day yesterday at the clinic and it was absolutely
                phenomenal. In just a couple of hours I was able to learn some
                of the intricacies in communicating with patients. I just wanted
                to thank you again for this opportunity. It really means a lot
                to me.”
              </div>

              <div className="mt-4 text-right text-sm sm:text-base">
                <div className="font-bold text-brand-neutral-700">Jacob</div>
                <div className="text-brand-neutral-200">02/01/2024</div>
              </div>

              <div className="absolute -right-4 -top-[5.3rem] h-fit -translate-x-1 -rotate-180 text-8xl">
                <GradientText>“</GradientText>
              </div>
            </div>
          </div>
        </div>

        <div className="ml-auto flex w-full max-w-2xl gap-4 px-7 xl:max-w-4xl">
          <div className="rounded-lg bg-gradient-to-l from-brand-neutral-950 via-[#3988F7] via-30% to-[#52CEE7] p-px">
            <div className="relative right-px top-px rounded-lg bg-white p-4">
              <div className="text-sm text-brand-neutral-600 sm:text-base">
                Our volunteers are fantastic; they're a huge help around the
                clinic, and we absolutely love having them as part of our team.
                Everything is going great with their support—they're truly
                awesome!"
              </div>

              <div className="mt-4 text-right text-sm sm:text-base">
                <div className="font-bold text-brand-neutral-700">Jessica</div>
                <div className="text-brand-neutral-200">02/05/2024</div>
              </div>

              <div className="absolute -left-4 -top-[5.3rem] h-fit -translate-x-1 rotate-180 scale-x-[-1] text-8xl">
                <GradientText>“</GradientText>
              </div>
            </div>
          </div>

          <Image
            src="/images/testimonials/profile-2.jpg"
            alt="Profile of User 2"
            className="h-fit w-36 rounded-full"
            width={100}
            height={100}
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
