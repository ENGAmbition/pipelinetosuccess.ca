"use client";

import { JSX, useEffect, useState } from "react";
import { SessionProvider, useSession } from "next-auth/react";
import { hasAdminPermissions } from "@/lib/utils/permissions";
import {
  Button,
  Input,
  Link,
  NextUIProvider,
  Spinner,
  Textarea,
} from "@nextui-org/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { trpc } from "@/lib/trpc/client";
import { Announcement } from "@prisma/client";
import { Status } from "@/types/status";
import Provider from "@/lib/trpc/Provider";
import { useRouter } from "next/navigation";
import { Permission } from "@/types/permission";
import { Navbar } from "@/components/ui/Navbar";
import { PipelineButton } from "@/components/ui/PipelineButton";

export default function Page(): JSX.Element {
  return (
    <Provider>
      <NextUIProvider>
        <SessionProvider>
          <Navbar />
          <Components />
        </SessionProvider>
      </NextUIProvider>
    </Provider>
  );
}

function Components() {
  const { data: session, status: sessionStatus } = useSession();

  const { mutateAsync: getAnnouncement } =
    trpc.getAnnouncementMutation.useMutation();

  const router = useRouter();

  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [fetchStatus, setFetchStatus] = useState<Status>("idle");
  const [updateStatus, setUpdateStatus] = useState<Status>("idle");

  const { mutateAsync: updateAnnouncement } =
    trpc.updateAnnouncement.useMutation();

  const schema = z.object({
    title: z.string().min(1).max(100),
    content: z.string().min(1).max(500),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: announcement?.title,
      content: announcement?.content,
    },
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (fetchStatus !== "idle") {
      return;
    }

    // get the announcement id from the url params
    const urlParams = new URLSearchParams(window.location.search);
    const announcementId = urlParams.get("id");

    if (!announcementId) {
      setFetchStatus("error");

      return;
    }

    setFetchStatus("loading");

    getAnnouncement({ id: announcementId })
      .then((data) => {
        if (!data) {
          setFetchStatus("error");

          return;
        }

        setAnnouncement({
          ...data,
          createdAt: new Date(data.createdAt),
          updatedAt: new Date(data.updatedAt),
        });

        // set the form values
        register("title", { value: data.title });
        register("content", { value: data.content });

        setFetchStatus("success");
      })
      .catch((e) => {
        setFetchStatus("error");
      });
  }, []);

  if (fetchStatus === "loading" || sessionStatus === "loading") {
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

  if (!announcement || fetchStatus === "error") {
    return (
      <main className="flex min-h-screen w-screen flex-col items-center justify-center p-12">
        <div className="flex w-full max-w-xl flex-col items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <h1 className="text-center text-4xl font-bold">
              Invalid announcement
            </h1>
            <p className="text-center text-lg">
              The announcement you are looking for does not exist.
            </p>
          </div>

          <PipelineButton
            color="primary"
            as={Link}
            href="/dashboard"
            className="w-full"
          >
            Go back
          </PipelineButton>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-screen flex-col items-start justify-start gap-10 p-12">
      <div className="flex w-full flex-col items-start justify-start gap-1">
        <h1 className="text-5xl font-bold">Edit Announcement</h1>
        <p className="w-full max-w-lg text-base">
          Welcome to the edit announcement page! Here you can edit an existing
          announcement.
        </p>
      </div>

      <form
        className="flex w-full flex-col items-start justify-start gap-4"
        onSubmit={handleSubmit((data) => {
          setUpdateStatus("loading");

          updateAnnouncement({
            auth: session.user.secret,
            announcement: {
              id: announcement.id,
              title: data.title || "",
              content: data.content || "",
            },
          })
            .then(() => {
              setUpdateStatus("success");

              router.push("/dashboard");
            })
            .catch(() => {
              setUpdateStatus("error");
            });
        })}
      >
        <Input
          label="Title"
          placeholder="Enter the title of the announcement"
          isInvalid={!!errors.title}
          errorMessage={errors.title?.message}
          {...register("title")}
        />
        <Textarea
          label="Content"
          placeholder="Enter the content of the announcement"
          isInvalid={!!errors.content}
          errorMessage={errors.content?.message}
          {...register("content")}
        />

        <div className="flex w-full flex-col items-center justify-center gap-2 sm:flex-row">
          <PipelineButton
            type="submit"
            color="primary"
            className="w-full disabled:opacity-50"
            disabled={updateStatus === "loading"}
          >
            {updateStatus === "loading" ? (
              <Spinner size="sm" color="white" />
            ) : (
              "Update"
            )}
          </PipelineButton>
          <PipelineButton
            as={Link}
            href="/dashboard"
            color="default"
            className="w-full disabled:opacity-50"
            disabled={updateStatus === "loading"}
          >
            Cancel
          </PipelineButton>
        </div>
      </form>
    </main>
  );
}
