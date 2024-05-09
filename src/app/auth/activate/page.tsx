"use client";

import { PipelineButton } from "@/components/ui/PipelineButton";
import config from "@/lib/config/user.config";
import { trpc } from "@/lib/trpc/client";
import Provider from "@/lib/trpc/Provider";
import { Permission } from "@/types/permission";
import { Status } from "@/types/status";
import {
  Button,
  Input,
  Navbar,
  Spinner,
  NextUIProvider,
  Link,
} from "@nextui-org/react";
import { SessionProvider, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  return (
    <Provider>
      <SessionProvider>
        <NextUIProvider>
          <Navbar />
          <Components />
        </NextUIProvider>
      </SessionProvider>
    </Provider>
  );
}

function Components() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [updateStatus, setUpdateStatus] = useState<Status>("idle");

  const { mutateAsync: activateAccount } = trpc.activateAccount.useMutation();

  if (status === "loading") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-6 lg:p-12">
        <Spinner color="primary" size="md" />
      </main>
    );
  }

  if (status === "unauthenticated" || !session) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-7 p-6 lg:p-12">
        <div className="flex flex-col items-center justify-center gap-2">
          <h1 className="text-center text-3xl font-bold md:text-4xl">
            Invalid session. Please sign in.
          </h1>
          <p className="text-center text-sm text-brand-neutral-600">
            You need to sign in to view this page.
          </p>
        </div>

        <PipelineButton
          color="primary"
          className="w-full max-w-60"
          as={Link}
          href="/"
        >
          Sign in
        </PipelineButton>
      </main>
    );
  }

  /**
   * If the users account is already activated, show a message
   */
  if (!session.user.permissions.includes(Permission.PENDING_ACTIVATION)) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-7 p-6 lg:p-12">
        <div className="flex flex-col items-center justify-center gap-2">
          <h1 className="text-center text-3xl font-bold md:text-4xl">
            Account already activated.
          </h1>
          <p className="text-center text-sm text-brand-neutral-600">
            Your account has already been activated. You can now access the
            dashboard.
          </p>
        </div>

        <PipelineButton
          color="primary"
          className="w-full max-w-60"
          as={Link}
          href="/"
        >
          Go to dashboard
        </PipelineButton>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-6 lg:p-12">
      <div className="flex w-full flex-col items-start justify-center gap-4 bg-gray-50 p-6 sm:p-8 md:p-12 lg:w-[30rem]">
        <div className="flex w-full flex-col items-start justify-center gap-2">
          <h1 className="text-4xl font-bold">Activate Account</h1>
          <p className="text-sm text-brand-neutral-600">
            Update your password to activate your account.
            <br />
            <br />
            <strong>
              You can not change your password after this step. An admin will
              need to reset it for you.
            </strong>
          </p>
        </div>

        <Input
          placeholder="New Password"
          type="password"
          disabled={updateStatus === "loading"}
          className="w-full disabled:opacity-50"
          required={true}
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        <PipelineButton
          size="md"
          className="w-full disabled:opacity-50"
          color="primary"
          disabled={updateStatus === "loading"}
          onClick={async () => {
            setUpdateStatus("loading");

            await activateAccount({
              auth: session.user.secret,
              password,
            })
              .then(() => {
                router.push("/");

                setUpdateStatus("success");
              })
              .catch((error) => {
                setUpdateStatus("error");
                setError(error.message);
              });
          }}
        >
          {updateStatus === "loading" ? (
            <Spinner color="white" size="sm" />
          ) : (
            "Sign in"
          )}
        </PipelineButton>

        {updateStatus === "success" && (
          <p className="text-sm text-green-500">
            Your account has been activated. You can now access the dashboard.
          </p>
        )}

        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    </main>
  );
}
