"use client";

import { useState } from "react";
import { LIMITS } from "@/content/limits";
import { addPerson, type AddedPerson } from "@/server/peopleActions";
import { Field } from "./forms/Field";
import { ResultLine } from "./forms/ResultLine";
import { useAction } from "./forms/useAction";

export function AddPerson() {
  const [email, setEmail] = useState("");
  const [added, setAdded] = useState<AddedPerson>({});

  const { run, isBusy, result } = useAction(async () => {
    setAdded({});

    const answer = await addPerson(email);

    if (answer.password) {
      setAdded(answer);
      setEmail("");
    }

    return { error: answer.error };
  });

  return (
    <form
      className="add"
      onSubmit={(event) => {
        event.preventDefault();
        run();
      }}
    >
      <Field
        name="email"
        label="Add somebody by email"
        type="email"
        maxLength={LIMITS.email}
        value={email}
        onType={setEmail}
        isRequired
      />
      <button className="button" disabled={isBusy}>
        {isBusy ? "Adding" : "Add"}
      </button>
      <ResultLine result={result} />
      {added.password && (
        <p className="result" role="status">
          Send {added.email} this temporary password. You won&apos;t see it
          again: <code>{added.password}</code>
        </p>
      )}
    </form>
  );
}
