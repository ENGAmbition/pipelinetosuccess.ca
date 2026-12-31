"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LIMITS } from "@/content/limits";
import { Field } from "./forms/Field";
import { ResultLine } from "./forms/ResultLine";
import { type Result, useAction } from "./forms/useAction";
import { getSignInMessage } from "./signInErrors";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { run, isBusy, result } = useAction(async (): Promise<Result> => {
    const answer = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (!answer?.ok) {
      return { error: getSignInMessage(answer?.error ?? "") };
    }

    router.push("/dashboard");
    router.refresh();

    return {};
  });

  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        run();
      }}
    >
      <Field
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        maxLength={LIMITS.email}
        value={email}
        onType={setEmail}
        isRequired
      />
      <Field
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        value={password}
        onType={setPassword}
        isRequired
      />
      <button className="button" disabled={isBusy}>
        {isBusy ? "Signing in" : "Sign in"}
      </button>
      <ResultLine result={result} />
    </form>
  );
}
