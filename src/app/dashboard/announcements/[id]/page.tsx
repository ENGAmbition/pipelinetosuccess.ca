import { notFound } from "next/navigation";
import { AnnouncementForm } from "@/components/AnnouncementForm";
import { DashboardPage } from "@/components/DashboardPage";
import {
  deleteAnnouncement,
  saveAnnouncement,
} from "@/server/announcementActions";
import { getAnnouncement } from "@/server/announcements";
import { requireAdmin } from "@/server/auth";

export const metadata = { title: "Edit announcement" };

export default async function EditAnnouncementPage({
  params,
}: PageProps<"/dashboard/announcements/[id]">) {
  await requireAdmin();

  const { id } = await params;
  const announcement = await getAnnouncement(id);

  if (!announcement) {
    notFound();
  }

  return (
    <DashboardPage title="Edit announcement">
      <AnnouncementForm
        title={announcement.title}
        content={announcement.content}
        submitLabel="Save"
        onSave={saveAnnouncement.bind(null, id)}
        onDelete={deleteAnnouncement.bind(null, id)}
      />
    </DashboardPage>
  );
}
