import BrainIcon from "@/components/icons/BrainIcon";
import DNAIcon from "@/components/icons/DNAIcon";
import PeerHelpIcon from "@/components/icons/PeerHelpIcon";
import { PipelineButton } from "@/components/ui/PipelineButton";
import { TeamCard } from "@/components/ui/TeamCard";
import { GradientText } from "@/components/ui/GradientText";
import { FC, JSX } from "react";
import { Link } from "@nextui-org/react";

const TeamsSection: FC = (): JSX.Element => {
  return (
    <section
      id="teams"
      className="relative z-10 flex w-full flex-col items-center bg-brand-neutral-50 p-12 py-20"
    >
      <div className="flex flex-col items-center justify-center gap-2 text-center">
        <h3 className="text-xs text-brand-neutral-600">Our Team</h3>
        <h2 className="text-4xl font-bold text-black">
          Join Our Wonderful <GradientText>Team!</GradientText>
        </h2>
        <p className="mt-1 w-full max-w-lg text-brand-neutral-600">
          Seeking motivated individuals for diverse roles in our team. Open to
          students, professionals, and volunteers eager to contribute to our
          success. Explore opportunities and embrace challenges.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-7 lg:mt-16">
        <TeamCard
          title="Web/Graphics Designer"
          content="Join us if you love crafting visually
                 stunning websites and graphics.
                 Use your creative flair to design
                 captivating digital experiences that
                 leave a lasting impression."
          icon={<PeerHelpIcon />}
          button={
            <PipelineButton
              buttonVariant="gradient"
              className="rounded-full"
              as={Link}
              href="https://forms.gle/7VXzZwiS3NhdT2aj8"
            >
              Apply Now
            </PipelineButton>
          }
        />
        <TeamCard
          title="Social Media"
          content="Be the voice of our brand across
                 social platforms! Join our team to
                 create engaging content, interact
                 with our audience, and drive
                 meaningful connections with our
                 community."
          icon={<DNAIcon />}
          button={
            <PipelineButton
              buttonVariant="gradient"
              className="rounded-full"
              as={Link}
              href="https://forms.gle/7VXzZwiS3NhdT2aj8"
            >
              Apply Now
            </PipelineButton>
          }
        />
        <TeamCard
          title="Academics"
          content="Dive into the world of knowledge
               with us! you'll contribute your
               expertise in physics, chemistry,
               math, or biochemistry. Help us
                develop engaging academic
                resources and workshops."
          icon={<BrainIcon />}
          button={
            <PipelineButton
              buttonVariant="gradient"
              className="rounded-full"
              as={Link}
              href="https://forms.gle/7VXzZwiS3NhdT2aj8"
            >
              Apply Now
            </PipelineButton>
          }
        />
      </div>
    </section>
  );
};

export default TeamsSection;
