"use client";

import { FC, JSX } from "react";
import BackgroundLineWave from "./BackgroundLineWave";
import { GradientText } from "@/components/ui/GradientText";
import { PipelineButton } from "@/components/ui/PipelineButton";
import Link from "next/link";

const UpdatesSection: FC = (): JSX.Element => {
  return (
    <section
      id="updates"
      className="relative z-10 flex flex-col items-center justify-center p-12 py-20"
    >
      {/** <BackgroundLineWave className="absolute left-0 top-0 -z-10" /> */}

      {/**
       * Header
       */}
      <div className="flex w-full flex-col items-center justify-center gap-1.5 text-center">
        <h3 className="text-xs text-brand-neutral-600">Updates</h3>
        <h1 className="text-3xl font-semibold">
          Sign Up Now For <GradientText>Updates!</GradientText>
        </h1>
        <p className="mt-1.5 max-w-lg text-brand-neutral-600">
          Get the latest news, exclusive offers, and exciting announcements
          delivered straight to your inbox. Join our mailing list now!
        </p>
      </div>

      {/**
       * Input to enter email for signing up for updates
       */}
      <div className="mt-7 flex h-auto w-full flex-row items-center justify-center gap-2">
        <PipelineButton
          as={Link}
          href="#"
          className="flex h-12 w-full max-w-32 flex-col items-center justify-center text-center font-poppins font-normal"
        >
          Join Now
        </PipelineButton>
      </div>
    </section>
  );
};

export default UpdatesSection;
