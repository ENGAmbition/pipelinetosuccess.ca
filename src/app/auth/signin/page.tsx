import { redirect } from "next/navigation";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { SignInForm } from "@/components/SignInForm";
import { getMe } from "@/server/auth";
import { isAdmin, isPending } from "@/server/permissions";

export const metadata = { title: "Sign in" };

export default async function SignInPage() {
  const me = await getMe();

  if (me && (isAdmin(me) || isPending(me))) {
    redirect("/dashboard");
  }

  return (
    <>
      <PageHeader title="Sign in" />
      <main className="page">
        <p className="lead">
          {me
            ? "You don't have access right now. Ask one of the admins for it."
            : "This is for the people who run Pipeline."}
        </p>
        <SignInForm />
      </main>
      <Footer />
    </>
  );
}
