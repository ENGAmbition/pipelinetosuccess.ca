"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { type Result } from "@/components/forms/useAction";
import { LIMITS } from "@/content/limits";
import { getAdmin } from "./auth";
import { db } from "./db";
import { NOT_ALLOWED } from "./messages";

const LIST = "/dashboard";
const GONE: Result = { error: "That announcement isn't there anymore." };

const Announcement = z.object({
  title: z.string().trim().min(1).max(LIMITS.title),
  content: z.string().trim().min(1).max(LIMITS.content),
});

const Id = z.uuid();

function readForm(form: FormData) {
  return Announcement.safeParse(Object.fromEntries(form));
}

export async function addAnnouncement(form: FormData): Promise<Result> {
  const admin = await getAdmin();

  if (!admin) {
    return NOT_ALLOWED;
  }

  const { data, success } = readForm(form);

  if (!success) {
    return { error: "It needs a title and something to say." };
  }

  await db.announcement.create({ data: { ...data, author: admin.email } });
  redirect(LIST);
}

export async function saveAnnouncement(
  id: string,
  form: FormData,
): Promise<Result> {
  const admin = await getAdmin();

  if (!admin) {
    return NOT_ALLOWED;
  }

  const { data, success } = readForm(form);

  if (!success || !Id.safeParse(id).success) {
    return { error: "It needs a title and something to say." };
  }

  const { count } = await db.announcement.updateMany({ where: { id }, data });

  if (count === 0) {
    return GONE;
  }

  redirect(LIST);
}

export async function deleteAnnouncement(id: string): Promise<Result> {
  if (!(await getAdmin())) {
    return NOT_ALLOWED;
  }

  if (!Id.safeParse(id).success) {
    return GONE;
  }

  await db.announcement.deleteMany({ where: { id } });
  redirect(LIST);
}
