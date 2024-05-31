import { FC } from "react";
import Image from "next/image";
import { GradientText } from "@/components/ui/GradientText";
import { PipelineButton } from "@/components/ui/PipelineButton";
import { Link } from "@nextui-org/react";

const HeroSection: FC = () => {
  return (
    <section
      id="hero"
      className="relative z-10 flex w-full flex-row items-center justify-start gap-12 bg-white p-12 py-20 xl:justify-center xl:gap-0 xl:-space-x-40"
    >
      <div className="flex flex-col items-start justify-start gap-8">
        <div className="flex w-full max-w-xl flex-col items-start justify-start gap-2">
          <h1 className="text-4xl font-bold text-black lg:text-5xl">
            Building <GradientText>Bridges</GradientText> from Academia to
            Real-World <GradientText>Success</GradientText> 
          </h1>
          <p className="text-xl text-brand-neutral-600">
            Empowering Guelph's students through practical experience and career
            development.
          </p>
        </div>

        <div className="flex flex-wrap items-start justify-start gap-4">
          <PipelineButton as={Link} href="#programs" buttonVariant="gradient">
            Get Started
          </PipelineButton>

          <PipelineButton as={Link} href="/announcements">
            See our latest updates!
          </PipelineButton>
        </div>
      </div>

      <Image
        src="/images/hero/hero-image.webp"
        alt="Hero Image"
        className="absolute bottom-0 right-0 -z-10 h-full w-full max-w-2xl rounded-xl opacity-10 sm:-right-32 lg:opacity-100 xl:relative "
        width={550}
        height={400}
      />
    </section>
  );
};

export default HeroSection;
