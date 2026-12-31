"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LIMITS } from "@/content/limits";
import { activate } from "@/server/peopleActions";
import { Field } from "./forms/Field";
import { ResultLine } from "./forms/ResultLine";
import { useAction } from "./forms/useAction";

export function ActivateForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");

  const { run, isBusy, result } = useAction(async (form: FormData) => {
    const answer = await activate(form);

    if (!answer.error) {
      router.push("/dashboard");
    }

    return answer;
  });

  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        run(new FormData(event.currentTarget));
      }}
    >
      <p className="lead">
        The one you signed in with is temporary. Pick your own and you&apos;re
        in.
      </p>
      <Field
        name="password"
        label="New password"
        type="password"
        autoComplete="new-password"
        minLength={LIMITS.shortestPassword}
        maxLength={LIMITS.longestPassword}
        value={password}
        onType={setPassword}
        isRequired
      />
      <button className="button" disabled={isBusy}>
        {isBusy ? "Saving" : "Save it"}
      </button>
      <ResultLine result={result} />
    </form>
  );
}
