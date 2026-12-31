import { readFile } from "node:fs/promises";
import path from "node:path";
import { Footer } from "./Footer";
import { PageHeader } from "./PageHeader";

interface LegalPageProps {
  title: string;
  file: "privacy" | "terms";
}

/** Shows one of the HTML files in src/content. They're ours, so they're safe to put in as is. */
export async function LegalPage({ title, file }: LegalPageProps) {
  const html = await readFile(
    path.join(process.cwd(), "src/content", `${file}.html`),
    "utf8",
  );

  return (
    <>
      <PageHeader title={title} />
      <main className="page legal" dangerouslySetInnerHTML={{ __html: html }} />
      <Footer />
    </>
  );
}
