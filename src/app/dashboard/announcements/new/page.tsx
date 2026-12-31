import { AnnouncementForm } from "@/components/AnnouncementForm";
import { DashboardPage } from "@/components/DashboardPage";
import { addAnnouncement } from "@/server/announcementActions";

export const metadata = { title: "New announcement" };

export default function NewAnnouncementPage() {
  return (
    <DashboardPage title="New announcement">
      <AnnouncementForm submitLabel="Post it" onSave={addAnnouncement} />
    </DashboardPage>
  );
}
