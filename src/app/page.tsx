"use client";

import {
  HeroSection,
  ProgramsSection,
  AboutSection,
  InitiativesSection,
  TestimonialsSection,
  TeamsSection,
  UpdatesSection,
  FooterSection,
} from "@/components/sections";
import { Navbar } from "@/components/ui/Navbar";
import Provider from "@/lib/trpc/Provider";
import { NextUIProvider } from "@nextui-org/react";
import { SessionProvider } from "next-auth/react";
import { JSX } from "react";

export default function Page(): JSX.Element {
  return (
    <Provider>
      <NextUIProvider>
        <SessionProvider>
          <Components />
        </SessionProvider>
      </NextUIProvider>
    </Provider>
  );
}

function Components() {
  return (
    <>
      <Navbar />

      <main className="mx-auto mt-20 flex min-h-screen w-fit flex-col lg:w-fit">
        <HeroSection />
        <ProgramsSection />
        <AboutSection />
        <InitiativesSection />
        <TestimonialsSection />
        <TeamsSection />
        <UpdatesSection />
        <FooterSection />
      </main>
    </>
  );
}
