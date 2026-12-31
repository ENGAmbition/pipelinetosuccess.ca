import "server-only";
import { db } from "./db";

export function getAnnouncements() {
  return db.announcement.findMany({ orderBy: { createdAt: "desc" } });
}

export function getAnnouncement(id: string) {
  return db.announcement.findUnique({ where: { id } });
}
