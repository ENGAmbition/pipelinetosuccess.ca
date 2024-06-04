"use client";

import { JSX, useState } from "react";
import { SessionProvider, signOut, useSession } from "next-auth/react";
import { hasAdminPermissions } from "@/lib/utils/permissions";
import { Button, Input, NextUIProvider, Spinner } from "@nextui-org/react";
import AnnouncementCard from "@/components/ui/AnnouncementCard/AnnouncementCard";
import { trpc } from "@/lib/trpc/client";
import Provider from "@/lib/trpc/Provider";
import { Permission } from "@/types/permission";
import { useRouter } from "next/navigation";
import {
  Navbar as NextUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
} from "@nextui-org/react";
import PipelineLogoLong from "@/components/icons/PipelineLogoLong";
import { PipelineButton } from "@/components/ui/PipelineButton";

export default function Page(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <Provider>
      <NextUIProvider>
        <SessionProvider>
          <NextUINavbar
            onMenuOpenChange={setIsMenuOpen}
            position="sticky"
            maxWidth="full"
            isBlurred={false}
          >
            <NavbarContent
              justify="start"
              className="flex flex-row justify-between"
            >
              <NavbarBrand>
                <PipelineLogoLong className="-mx-7 h-12" />
              </NavbarBrand>

              <NavbarMenuToggle
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              />
            </NavbarContent>

            <NavbarMenu>
              <NavbarMenuItem>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </NavbarMenuItem>
              <NavbarMenuItem>
                <Link href="/dashboard" className="hover:underline">
                  Manage Announcements
                </Link>
              </NavbarMenuItem>
              <NavbarMenuItem>
                <Link href="/dashboard/admin/users" className="hover:underline">
                  Manage Users
                </Link>
              </NavbarMenuItem>
              <NavbarMenuItem>
                <PipelineButton
                  onClick={async () => await signOut()}
                  size="md"
                  color="default"
                >
                  Sign out
                </PipelineButton>
              </NavbarMenuItem>
            </NavbarMenu>
          </NextUINavbar>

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

          <PipelineButton
            color="primary"
            as={Link}
            href="/auth/signin"
            className="w-full"
          >
            Sign in
          </PipelineButton>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-start justify-start gap-4 p-12">
      {/**
       * User info
       */}
      <section className="flex w-full flex-col items-start justify-start gap-6 rounded-xl border p-6">
        <div className="flex w-full flex-col items-start justify-start gap-1">
          <h1 className="text-4xl font-bold">
            Welcome, {session.user.email.split("@")[0]}!
          </h1>
          {/** Email */}
          <p className="w-full max-w-lg text-base">
            You are currently signed in as {session.user.email}.
          </p>

          {/** Permissions list */}
          <div className="flex flex-row items-center justify-start gap-2">
            {session.user.permissions.length > 0 ? (
              session.user.permissions.map((permission) => (
                <p
                  key={permission}
                  className="rounded-xl border px-2 py-1 text-xs text-brand-neutral-700"
                >
                  {permission.toUpperCase()}
                </p>
              ))
            ) : (
              <p className="rounded-xl border px-2 py-1 text-xs text-brand-neutral-700">
                USER
              </p>
            )}
          </div>

          <div className="mt-4 flex w-full flex-row items-center justify-start gap-2">
            <PipelineButton
              onClick={async () => await signOut()}
              color="default"
            >
              Sign out
            </PipelineButton>

            <PipelineButton
              as={Link}
              href="/dashboard/admin/users"
              color="primary"
            >
              Manage Users
            </PipelineButton>
          </div>
        </div>
      </section>

      {/**
       * Manage announcements
       */}
      <section className="flex w-full flex-col items-start justify-start gap-6 rounded-xl border p-6">
        <div className="flex w-full flex-col items-start justify-start gap-1">
          <h1 className="text-4xl font-bold">Manage Announcements</h1>
          <p className="w-full max-w-lg text-base">
            Welcome to the announcements page! Here you can view all of the
            announcements that have been made.
          </p>

          <div className="mt-2 flex w-full flex-row items-center justify-start gap-2">
            <PipelineButton
              as={Link}
              href="/dashboard/announcements/create"
              color="primary"
              className="w-full max-w-52 disabled:opacity-50 sm:max-w-72"
            >
              Create Announcement
            </PipelineButton>
            <Input
              type="search"
              placeholder="Search for an announcement"
              label="Search"
              className="h-12 w-full"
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
                onDelete={async () => {
                  router.refresh();
                }}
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
