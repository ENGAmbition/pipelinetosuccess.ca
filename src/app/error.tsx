"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="page alone">
      <h1>That didn&apos;t load</h1>
      <p className="lead">It&apos;s on our end. Give it a minute.</p>
      <button type="button" className="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
