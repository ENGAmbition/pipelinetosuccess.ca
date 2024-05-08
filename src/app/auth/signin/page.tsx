"use client";

import { JSX, useState } from "react";
import { signIn } from "next-auth/react";
import { Button, Input, NextUIProvider } from "@nextui-org/react";

export default function Page(): JSX.Element {
  return (
    <NextUIProvider>
      <Components />
    </NextUIProvider>
  );
}

function Components() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  return (
    <main className="flex min-h-screen w-screen flex-col items-center justify-center p-24">
      <div className="flex w-full max-w-2xl flex-col items-start justify-start gap-4 rounded-xl bg-gray-50 p-6">
        <div className="flex flex-col items-start justify-start gap-2">
          <h1 className="text-4xl font-bold">Sign in</h1>
          <p className="text-base">Sign in to your account</p>
        </div>

        <form
          className="flex w-full flex-col gap-4"
          onSubmit={async (e) => {
            e.preventDefault();

            await signIn("credentials", {
              email: data.email,
              password: data.password,
              redirect: true,
              callbackUrl: "/dashboard",
            });
          }}
        >
          <Input
            type="email"
            label="Email"
            placeholder="Email"
            className="w-full"
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />

          <Input
            type="password"
            label="Password"
            placeholder="Password"
            className="w-full"
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />

          <Button color="primary" type="submit" className="w-full">
            Sign in
          </Button>
        </form>
      </div>
    </main>
  );
}
