import letters from "@/content/logo.json";

export function Logo() {
  return (
    <svg viewBox="80 60 1400 345" fill="currentColor" aria-hidden="true">
      {letters.map(({ d, at }) => (
        <path key={at + d.length} d={d} transform={`translate(${at})`} />
      ))}
    </svg>
  );
}
