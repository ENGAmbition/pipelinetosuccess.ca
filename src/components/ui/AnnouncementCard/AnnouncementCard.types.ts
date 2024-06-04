import { Announcement } from "@prisma/client";
import { User } from "next-auth";

export type AnnouncementCardProps = {
  announcement: Announcement;
  user?: User;
  onDelete?: () => Promise<void>;
};
