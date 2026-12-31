"use client";

import Link from "next/link";
import { useState } from "react";
import { LIMITS } from "@/content/limits";
import { DeleteButton } from "./forms/DeleteButton";
import { Field } from "./forms/Field";
import { ResultLine } from "./forms/ResultLine";
import { type Result, useAction } from "./forms/useAction";

interface AnnouncementFormProps {
  title?: string;
  content?: string;
  submitLabel: string;
  onSave: (form: FormData) => Promise<Result>;
  onDelete?: () => Promise<Result>;
}

export function AnnouncementForm({
  title: oldTitle = "",
  content: oldContent = "",
  submitLabel,
  onSave,
  onDelete,
}: AnnouncementFormProps) {
  const [title, setTitle] = useState(oldTitle);
  const [content, setContent] = useState(oldContent);
  const saving = useAction(onSave);
  const deleting = useAction(onDelete ?? (async () => undefined));
  const isBusy = saving.isBusy || deleting.isBusy;

  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        saving.run(new FormData(event.currentTarget));
      }}
    >
      <Field
        name="title"
        label="Title"
        maxLength={LIMITS.title}
        value={title}
        onType={setTitle}
        isRequired
      />
      <Field
        name="content"
        label="What's going on"
        maxLength={LIMITS.content}
        value={content}
        onType={setContent}
        isLong
        isRequired
      />
      <div className="row">
        <button className="button" disabled={isBusy}>
          {saving.isBusy ? "Saving" : submitLabel}
        </button>
        <Link className="button plain" href="/dashboard">
          Cancel
        </Link>
        {onDelete && (
          <DeleteButton isDisabled={isBusy} onDelete={deleting.run} />
        )}
      </div>
      <ResultLine
        result={saving.result.error ? saving.result : deleting.result}
      />
    </form>
  );
}
