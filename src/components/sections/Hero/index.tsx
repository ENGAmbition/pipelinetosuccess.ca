import { FC } from "react";
import Image from "next/image";
import { GradientText } from "@/components/ui/GradientText";
import { PipelineButton } from "@/components/ui/PipelineButton";
import Link from "next/link";

const HeroSection: FC = () => {
  return (
    <section
      id="hero"
      className="grid w-full grid-cols-1 items-start justify-start gap-8 px-10 py-12 sm:px-20 sm:py-20 md:grid-cols-2"
    >
      <div className="flex flex-col items-start justify-start">
        <div className="flex w-full max-w-xl flex-col items-start justify-start">
          <h1 className="mb-4 text-4xl font-bold text-black lg:text-5xl">
            Building <GradientText>Bridges</GradientText> from Academia to
            Real-World <GradientText>Success</GradientText>
          </h1>
          <p className="text-gray-00 mb-8 text-xl text-brand-neutral-600">
            Empowering Guelph's students through practical experience and career
            development.
          </p>
        </div>

        <div className="flex flex-wrap items-start justify-start gap-4">
          <PipelineButton className="font-poppins" as={Link} href="#programs">
            Get Started
          </PipelineButton>
          <PipelineButton
            buttonVariant="outlined"
            className="font-poppins"
            as={Link}
            href="#updates"
          >
            Learn More
          </PipelineButton>
        </div>
      </div>

      <div className="flex flex-col justify-start md:justify-end">
        <Image
          src="/images/hero/image.png"
          alt="Hero Image"
          className="hidden max-w-2xl rounded-lg md:flex"
          width={550}
          height={400}
        />
      </div>
    </section>
  );
};

export default HeroSection;
