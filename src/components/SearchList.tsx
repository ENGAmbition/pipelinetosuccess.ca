"use client";

import { type ReactNode, useState } from "react";
import { Field } from "./forms/Field";

interface Row {
  id: string;
  /** What the search looks through. */
  words: string;
  row: ReactNode;
}

interface SearchListProps {
  label: string;
  rows: Row[];
  /** Shown when there's nothing at all. */
  empty: string;
}

const FEWEST_TO_SEARCH = 6;

export function SearchList({ label, rows, empty }: SearchListProps) {
  const [query, setQuery] = useState("");
  const wanted = query.trim().toLowerCase();
  const found = rows.filter(({ words }) =>
    words.toLowerCase().includes(wanted),
  );

  if (rows.length === 0) {
    return <p className="lead">{empty}</p>;
  }

  return (
    <>
      {rows.length >= FEWEST_TO_SEARCH && (
        <Field
          name="search"
          label={label}
          type="search"
          value={query}
          onType={setQuery}
        />
      )}
      {found.length === 0 && <p className="lead">Nothing matches that.</p>}
      <ul className="rows">
        {found.map(({ id, row }) => (
          <li key={id}>{row}</li>
        ))}
      </ul>
    </>
  );
}
