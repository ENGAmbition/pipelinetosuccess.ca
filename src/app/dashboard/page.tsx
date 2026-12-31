import Link from "next/link";
import { DashboardPage } from "@/components/DashboardPage";
import { formatDay } from "@/components/formatDay";
import { SearchList } from "@/components/SearchList";
import { getAnnouncements } from "@/server/announcements";
import { requireAdmin } from "@/server/auth";

export const metadata = { title: "Dashboard" };

export default async function AnnouncementsAdminPage() {
  await requireAdmin();

  const announcements = await getAnnouncements();
  const rows = announcements.map(
    ({ id, title, content, author, createdAt }) => ({
      id,
      words: `${title} ${content} ${author}`,
      row: (
        <>
          <div>
            <h2>{title}</h2>
            <p>
              {formatDay(createdAt)}, by {author}
            </p>
          </div>
          <Link
            className="button small plain"
            href={`/dashboard/announcements/${id}`}
            aria-label={`Edit ${title}`}
          >
            Edit
          </Link>
        </>
      ),
    }),
  );

  return (
    <DashboardPage
      title="Announcements"
      action={
        <Link className="button" href="/dashboard/announcements/new">
          New announcement
        </Link>
      }
    >
      <SearchList
        label="Search announcements"
        rows={rows}
        empty="You haven't posted anything yet."
      />
    </DashboardPage>
  );
}
