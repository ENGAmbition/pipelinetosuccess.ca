import { LegalPage } from "@/components/LegalPage";

export const dynamic = "force-static";
export const metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" file="privacy" />;
}
