"use client";

import { JSX, useEffect, useState } from "react";
import { SessionProvider, signIn, useSession } from "next-auth/react";
import { Button, Input, NextUIProvider, Spinner } from "@nextui-org/react";
import { Status } from "@/types/status";
import { Navbar } from "@/components/ui/Navbar";
import { useRouter } from "next/navigation";
import { PipelineButton } from "@/components/ui/PipelineButton";

export default function Page(): JSX.Element {
  return (
    <SessionProvider>
      <NextUIProvider>
        <Navbar />
        <Components />
      </NextUIProvider>
    </SessionProvider>
  );
}

function Components() {
  const { data: session } = useSession();

  const router = useRouter();

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const error = urlParams.get("error");

    switch (error) {
      case "CredentialsSignin": {
        setStatus("error");
        setError("Invalid credentials. Please try again.");
        break;
      }
      default: {
        setStatus("error");
        setError(error);
      }
    }
  }, []);

  // if the user is already signed in, redirect them to the dashboard
  if (session) {
    router.push("/dashboard");

    return (
      <main className="flex min-h-screen w-screen items-center justify-center">
        <Spinner size="lg" color="primary" />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-screen flex-col items-center justify-start p-12">
      <div className="flex w-full max-w-2xl flex-col items-start justify-start gap-4 rounded-xl bg-gray-50 p-6">
        <div className="flex flex-col items-start justify-start gap-2">
          <h1 className="text-4xl font-bold">Sign in</h1>
          <p className="text-base">Sign in to your account</p>
        </div>

        <form
          className="flex w-full flex-col gap-4"
          onSubmit={async (e) => {
            e.preventDefault();

            setStatus("loading");

            await signIn("credentials", {
              email: data.email,
              password: data.password,
              redirect: true,
              callbackUrl: "/dashboard",
            })
              .then(() => {
                setError(null);
                setStatus("success");
              })
              .catch(() => {
                setStatus("error");
              });
          }}
        >
          <Input
            type="email"
            label="Email"
            placeholder="Email"
            className="w-full disabled:opacity-50"
            disabled={status === "loading"}
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />

          <Input
            type="password"
            label="Password"
            placeholder="Password"
            className="w-full disabled:opacity-50"
            disabled={status === "loading"}
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />

          <PipelineButton
            color="primary"
            type="submit"
            className="w-full disabled:opacity-50"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <Spinner size="sm" color="white" />
            ) : (
              "Sign in"
            )}
          </PipelineButton>
        </form>

        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    </main>
  );
}
