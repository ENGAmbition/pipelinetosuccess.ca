import { redirect } from "next/navigation";
import { ActivateForm } from "@/components/ActivateForm";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getMe } from "@/server/auth";
import { isPending } from "@/server/permissions";

export const metadata = { title: "Set your new password" };

export default async function ActivatePage() {
  const me = await getMe();

  if (!me) {
    redirect("/auth/signin");
  }

  if (!isPending(me)) {
    redirect("/dashboard");
  }

  return (
    <>
      <PageHeader title="Set your new password" />
      <main className="page">
        <ActivateForm />
      </main>
      <Footer />
    </>
  );
}
