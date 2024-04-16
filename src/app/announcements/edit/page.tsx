import { JSX } from "react";

const { data: session, status: sessionStatus } = useSession();

export default function Page(): JSX.Element {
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
