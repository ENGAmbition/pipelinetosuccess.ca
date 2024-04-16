import { JSX } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { hasPermissions } from "@/lib/utils/hasPermissions";
import { Permission } from "@/types/permission";

export default function Page(): JSX.Element {
  const { data: session } = useSession();
  const router = useRouter();

  // user does not have required permissions, redirect to home page
  if (!session || !hasPermissions(session.user.permissions, Permission.ADMIN) && !hasPermissions(session.user.permissions, Permission.SUPERADMIN)) {
    router.push("/");
    return <></>;
  }

  // If user has required permissions, render the page
  return (
    <>
      <Components />
    </>
  );
}

function Components() {
  return (
    <main className="flex min-h-screen w-screen flex-col items-center justify-center gap-10 p-24"></main>
  );
}
