"use client";

import { FooterSection } from "@/components/sections";
import { AnnouncementCard } from "@/components/ui/AnnouncementCard";
import { GradientText } from "@/components/ui/GradientText";
import { Navbar } from "@/components/ui/Navbar";
import Provider from "@/lib/trpc/Provider";
import { trpc } from "@/lib/trpc/client";
import { Link, NextUIProvider, Spinner } from "@nextui-org/react";
import { SessionProvider } from "next-auth/react";
import { useRouter } from "next/navigation";
import { JSX } from "react";

export default function Page(): JSX.Element {
  "use client";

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
  const { data: announcements } = trpc.getAllAnnouncementsQuery.useQuery();

  const router = useRouter();

  return (
    <>
      <Navbar />

      <main className="flex min-h-screen w-screen flex-col gap-6 p-12">
        <div className="flex flex-col items-start justify-start gap-3">
          <h1 className="text-4xl font-bold text-black sm:text-6xl">
            Stay <GradientText>Updated</GradientText>
          </h1>
          <p className="w-full max-w-3xl text-lg text-brand-neutral-600">
            Stay up-to-date with our <GradientText>latest</GradientText>{" "}
            announcements! You can find all of our announcements here, including
            updates regarding our programs, events, and more.
          </p>

          <Link href="/" size="md">
            Go back
          </Link>
        </div>

        {announcements ? (
          announcements.map((announcement) => (
            <AnnouncementCard
              key={announcement.id}
              announcement={{
                ...announcement,
                updatedAt: new Date(announcement.updatedAt),
                createdAt: new Date(announcement.createdAt),
              }}
              onDelete={async () => {
                router.refresh();
              }}
            />
          ))
        ) : (
          <Spinner size="lg" color="primary" />
        )}
      </main>

      <FooterSection />
    </>
  );
}
