"use client";

import { useEffect, useState } from "react";

const FORGET_AFTER = 4000;

interface DeleteButtonProps {
  onDelete: () => void;
  isDisabled?: boolean;
  isSmall?: boolean;
}

/** Asks once more before it deletes anything. */
export function DeleteButton({
  onDelete,
  isDisabled = false,
  isSmall = false,
}: DeleteButtonProps) {
  const [isAsking, setIsAsking] = useState(false);

  useEffect(() => {
    if (!isAsking) {
      return;
    }

    const timer = setTimeout(() => setIsAsking(false), FORGET_AFTER);

    return () => clearTimeout(timer);
  }, [isAsking]);

  const handleClick = (): void => {
    setIsAsking(!isAsking);

    if (isAsking) {
      onDelete();
    }
  };

  return (
    <button
      type="button"
      className={`button plain${isSmall ? " small" : ""}`}
      disabled={isDisabled}
      onClick={handleClick}
    >
      {isAsking ? "Really delete?" : "Delete"}
    </button>
  );
}
