"use client";

import { useState } from "react";
import { removePerson, setAdmin } from "@/server/peopleActions";
import { DeleteButton } from "./forms/DeleteButton";
import { ResultLine } from "./forms/ResultLine";
import { useAction } from "./forms/useAction";

interface PersonRowProps {
  id: string;
  email: string;
  about: string;
  isAdmin: boolean;
  isPending: boolean;
  /** You can't change yourself or a superadmin. */
  isLocked: boolean;
}

export function PersonRow({
  id,
  email,
  about,
  isAdmin,
  isPending,
  isLocked,
}: PersonRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const changing = useAction(setAdmin);
  const removing = useAction(removePerson);
  const isBusy = changing.isBusy || removing.isBusy;

  return (
    <>
      <div>
        <h2>{email}</h2>
        <p>{about}</p>
        <ResultLine
          result={changing.result.error ? changing.result : removing.result}
        />
      </div>
      {!isLocked && (
        <div className="row">
          {isEditing && !isPending && (
            <button
              type="button"
              className="button small plain"
              disabled={isBusy}
              onClick={() => changing.run(id, !isAdmin)}
            >
              {isAdmin ? "Remove admin" : "Make admin"}
            </button>
          )}
          {isEditing && (
            <DeleteButton
              isSmall
              isDisabled={isBusy}
              onDelete={() => removing.run(id)}
            />
          )}
          <button
            type="button"
            className="button small plain"
            aria-label={`${isEditing ? "Stop editing" : "Edit"} ${email}`}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Done" : "Edit"}
          </button>
        </div>
      )}
    </>
  );
}
