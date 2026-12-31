import { LegalPage } from "@/components/LegalPage";

export const dynamic = "force-static";
export const metadata = { title: "Terms of use" };

export default function TermsPage() {
  return <LegalPage title="Terms of use" file="terms" />;
}
