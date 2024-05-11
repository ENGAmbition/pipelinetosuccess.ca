"use client";

import { JSX, useState } from "react";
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
import Provider from "@/lib/trpc/Provider";
import { useRouter } from "next/navigation";
import { Status } from "@/types/status";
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

  const { mutateAsync: createAnnouncement } =
    trpc.createAnnouncement.useMutation();

  const router = useRouter();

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
      title: "",
      content: "",
    },
    resolver: zodResolver(schema),
  });

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  if (sessionStatus === "loading") {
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
    <main className="flex min-h-screen w-screen flex-col items-start justify-start gap-10 p-12">
      <div className="flex w-full flex-col items-start justify-start gap-1">
        <h1 className="text-5xl font-bold">Create Announcement</h1>
        <p className="w-full max-w-lg text-base">
          Welcome to the create announcement page! Here you can create a new
          announcement.
        </p>
      </div>

      <form
        className="flex w-full flex-col items-start justify-start gap-4"
        onSubmit={handleSubmit((data) => {
          setStatus("loading");

          createAnnouncement({ auth: session.user.secret, announcement: data })
            .then(() => {
              setStatus("success");

              router.push("/dashboard");
            })
            .catch((error) => {
              setStatus("error");

              setError(error.message);
            });
        })}
      >
        <Input
          {...register("title")}
          label="Title"
          placeholder="Enter the title of the announcement"
          isInvalid={!!errors.title}
          errorMessage={errors.title?.message}
        />
        <Textarea
          {...register("content")}
          label="Content"
          placeholder="Enter the content of the announcement"
          isInvalid={!!errors.content}
          errorMessage={errors.content?.message}
        />

        <div className="flex w-full flex-col items-center justify-center gap-2 sm:flex-row">
          <PipelineButton
            type="submit"
            color="primary"
            className="w-full disabled:opacity-50"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <Spinner size="sm" color="white" />
            ) : (
              "Create Announcement"
            )}
          </PipelineButton>
          <PipelineButton
            as={Link}
            href="/dashboard"
            color="default"
            className="w-full disabled:opacity-50"
            disabled={status === "loading"}
          >
            Cancel
          </PipelineButton>
        </div>
      </form>

      <p className="text-sm text-red-500">{error}</p>
    </main>
  );
}
