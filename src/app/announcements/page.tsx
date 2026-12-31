import { connection } from "next/server";
import { Footer } from "@/components/Footer";
import { formatDay } from "@/components/formatDay";
import { PageHeader } from "@/components/PageHeader";
import { getAnnouncements } from "@/server/announcements";

export const metadata = { title: "Announcements" };

export default async function AnnouncementsPage() {
  await connection();

  const announcements = await getAnnouncements();

  return (
    <>
      <PageHeader title="Announcements" />
      <main className="page announcements">
        {announcements.length === 0 && (
          <p className="lead">Nothing right now. Check back soon.</p>
        )}
        {announcements.map(({ id, title, content, createdAt }) => (
          <article key={id}>
            <time dateTime={createdAt.toISOString()}>
              {formatDay(createdAt)}
            </time>
            <div>
              <h2>{title}</h2>
              <p>{content}</p>
            </div>
          </article>
        ))}
      </main>
      <Footer />
    </>
  );
}
