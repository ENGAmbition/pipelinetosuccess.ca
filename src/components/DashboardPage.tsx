import { type SiteLink } from "@/content/links";
import { requireAdmin } from "@/server/auth";
import { Nav } from "./Nav";
import { SignOutButton } from "./SignOutButton";

const LINKS: SiteLink[] = [
  { label: "Announcements", href: "/dashboard" },
  { label: "People", href: "/dashboard/people" },
];

interface DashboardPageProps {
  title: string;
  /** A button that goes across from the title. */
  action?: React.ReactNode;
  children: React.ReactNode;
}

/** Every dashboard page goes in one of these. It only lets admins in. */
export async function DashboardPage({
  title,
  action,
  children,
}: DashboardPageProps) {
  await requireAdmin();

  return (
    <div className="dashboard">
      <header className="royal">
        <Nav links={LINKS}>
          <SignOutButton />
        </Nav>
        <div className="title">
          <h1>{title}</h1>
          {action}
        </div>
      </header>
      <main className="page">{children}</main>
    </div>
  );
}
