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

      <main className="flex min-h-screen w-screen flex-1 flex-col">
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
