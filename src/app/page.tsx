"use client";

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
    <main className="flex min-h-screen w-full flex-row items-start justify-center gap-6"></main>
  );
}
