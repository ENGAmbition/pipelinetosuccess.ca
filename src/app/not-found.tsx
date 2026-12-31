import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Nothing here" />
      <main className="page">
        <p className="lead">This page moved, or it was never here.</p>
        <Link className="button" href="/">
          Back to the home page
        </Link>
      </main>
      <Footer />
    </>
  );
}
