"use client";

import { JSX, useState } from "react";
import { SessionProvider, signOut, useSession } from "next-auth/react";
import { hasAdminPermissions } from "@/lib/utils/permissions";
import { Button, Input, NextUIProvider, Spinner } from "@nextui-org/react";
import AnnouncementCard from "@/components/ui/AnnouncementCard/AnnouncementCard";
import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import Provider from "@/lib/trpc/Provider";
import { Permission } from "@/types/permission";
import { useRouter } from "next/navigation";
import PipelineLogoLong from "@/components/icons/PipelineLogoLong";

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
  const { data: session, status: sessionStatus } = useSession();

  // trpc query to get all of the announcements
  const { data: announcements, status } =
    trpc.getAllAnnouncementsQuery.useQuery();

  const router = useRouter();

  const [query, setQuery] = useState<string>("");

  if (status === "loading" || sessionStatus === "loading") {
    return (
      <main className="flex min-h-screen w-screen items-center justify-center">
        <Spinner size="lg" color="primary" />
      </main>
    );
  }

  /**
   * If the user hasn't activated their account, route them to /auth/activate
   */
  if (session?.user.permissions.includes(Permission.PENDING_ACTIVATION)) {
    router.push("/auth/activate");

    return (
      <main className="flex min-h-screen flex-col items-center justify-start p-6 lg:p-12">
        <Spinner color="primary" size="md" />
      </main>
    );
  }

  /**
   * Verify whether the user has the required permissions to access the page.
   *
   * Required: ADMIN or SUPERADMIN
   */
  if (!session || !hasAdminPermissions(session.user.permissions)) {
    return (
      <main className="flex min-h-screen w-screen flex-col items-center justify-center p-12">
        <div className="flex w-full max-w-xl flex-col items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <h1 className="text-center text-4xl font-bold">
              Invalid permissions
            </h1>
            <p className="text-center text-lg">
              You do not have the required permissions to access this page.
            </p>
          </div>

          <Button
            color="primary"
            as={Link}
            href="/auth/signin"
            className="w-full"
          >
            Sign in
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-full flex-row items-start justify-start gap-6">
      {/**
       * Sidebar with the user profile and logout button
       */}
      <div className="fixed z-50 flex min-h-screen w-72 flex-col items-start justify-between gap-6 border-r bg-white p-4">
        <div className="flex w-full flex-col items-start justify-start gap-12">
          <div className="flex w-full flex-col items-center justify-center gap-1">
            <PipelineLogoLong className="-m-7" />

            <p className="w-full max-w-lg text-center text-base">
              {session.user.email}
            </p>
            <p className="w-full max-w-lg truncate text-center text-xs text-brand-neutral-400">
              {session.user.id}
            </p>
          </div>

          <div className="flex w-full flex-col items-start justify-start gap-2">
            <Button
              href="/"
              as={Link}
              color="default"
              className="w-full disabled:opacity-50"
            >
              Home
            </Button>

            <Button
              color="default"
              className="w-full disabled:opacity-50"
              disabled={true}
            >
              Announcements
            </Button>

            <Button
              as={Link}
              href="/dashboard/admin/users"
              color="default"
              className="w-full"
            >
              Manage Users
            </Button>
          </div>
        </div>

        <Button
          onClick={async () => await signOut()}
          color="primary"
          className="w-full"
        >
          Sign Out
        </Button>
      </div>

      {/**
       * Main Content
       */}
      <section className="ml-80 flex min-h-screen w-full flex-col items-start justify-start gap-6 p-12">
        <div className="flex w-full flex-col items-start justify-start gap-1">
          <h1 className="text-5xl font-bold">Announcements</h1>
          <p className="w-full max-w-lg text-base">
            Welcome to the announcements page! Here you can view all of the
            announcements that have been made.
          </p>

          <div className="mt-2 flex w-full flex-row items-center justify-start gap-2">
            <Button
              as={Link}
              href="/dashboard/announcements/create"
              color="primary"
              className="w-full max-w-52 disabled:opacity-50 sm:max-w-72"
            >
              Create Announcement
            </Button>
            <Input
              type="search"
              placeholder="Search"
              className="w-full"
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {announcements && announcements.length > 0 ? (
          announcements.map((announcement) => {
            if (
              query.length > 0 &&
              !(announcement.title + announcement.content).includes(query)
            ) {
              return null;
            }

            return (
              <AnnouncementCard
                key={announcement.id}
                announcement={{
                  ...announcement,
                  createdAt: new Date(announcement.createdAt),
                  updatedAt: new Date(announcement.updatedAt),
                }}
                user={session.user}
              />
            );
          })
        ) : (
          <p>No announcements have been made yet.</p>
        )}
      </section>
    </main>
  );
}
