import { GradientText } from "@/components/ui/GradientText";
import { Link } from "@nextui-org/react";
import Image from "next/image";
import { FC, JSX } from "react";

const AboutSection: FC = (): JSX.Element => {
  return (
    <section
      id="about"
      className="relative z-10 flex w-full flex-col items-center justify-center bg-white p-12 py-20"
    >
      <div className="flex w-full flex-col items-center gap-2 text-center">
        <h3 className="text-xs text-brand-neutral-600">About Us</h3>
        <h2 className="text-4xl font-bold text-black">
          Discover Our <GradientText>Identity</GradientText>
        </h2>
        <p className="mt-1 max-w-2xl text-brand-neutral-600">
          To Strive. To Create. To Serve. By Gryphons, For Gryphons.
        </p>
      </div>

      <div className="mt-12 flex w-full flex-row items-center justify-center gap-12 lg:mt-16">
        <div className="flex w-full max-w-2xl flex-col items-start justify-start gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-semibold">About Us!</h2>
            <p className="text-left text-base leading-relaxed text-brand-neutral-600">
              Established by Katherine Yu, Pipeline to Success stands as a
              beacon for students navigating the transition from university life
              to their future careers. As an official student organization,
              we're committed to guiding you through the pivotal moments of your
              academic journey.
            </p>
          </div>

          {/**
           *
           * These images are hidden on desktop
           *
           */}
          <div className="hidden w-full flex-row gap-4 sm:flex lg:hidden">
            <Image
              className="h-full w-full max-w-60 rounded-xl"
              src="/images/about/image-1.webp"
              alt="About us image 1"
              width={500}
              height={500}
            />

            <Image
              className="h-full w-full max-w-60 rounded-xl"
              src="/images/about/image-2.webp"
              alt="About us image 2"
              width={500}
              height={500}
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-semibold">Our Mission!</h2>
            <p className="text-left text-base leading-relaxed text-brand-neutral-600">
              Our mission is to create essential links that advance students
              towards their career ambitions. We provide a variety of programs
              aimed at offering practical, real-world experiences in clinical
              and research settings. Each initiative is thoughtfully designed to
              offer meaningful support that enriches students' academic paths.
            </p>

            <p className="text-left text-base leading-relaxed text-brand-neutral-600">
              Find us on{" "}
              <Link href="https://gryphlife.uoguelph.ca/organization/pipeline">
                GryphLife
              </Link>
              !
            </p>
          </div>

          {/**
           *
           * These images are hidden on desktop
           *
           */}
          <Image
            className="flex h-full w-full rounded-xl lg:hidden"
            src="/images/about/image-3.webp"
            alt="About us image 3"
            width={1920}
            height={1080}
          />
        </div>

        {/**
         *
         * These images are hidden on mobile
         *
         */}
        <div className="flex flex-col items-center justify-center">
          <div className="hidden flex-row gap-4 lg:flex">
            <Image
              className="h-auto w-full max-w-xs rounded-xl"
              src="/images/about/image-1.webp"
              alt="About us image 1"
              width={500}
              height={500}
            />

            <Image
              className="h-auto w-full max-w-xs rounded-xl"
              src="/images/about/image-2.webp"
              alt="About us image 2"
              width={500}
              height={500}
            />
          </div>

          <Image
            className="hidden h-full w-full max-w-4xl rounded-xl lg:flex"
            src="/images/about/image-3.webp"
            alt="About us image 3"
            width={1920}
            height={1080}
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
