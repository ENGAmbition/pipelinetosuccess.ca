import "server-only";
import { db } from "./db";

/** Everything it's fine to show. The password and the old secret stay on the server. */
const SHOWN = {
  id: true,
  email: true,
  permissions: true,
  createdAt: true,
  createdBy: true,
} as const;

function withEmail(email: string) {
  return { email: { equals: email, mode: "insensitive" as const } };
}

export function getPeople() {
  return db.user.findMany({ select: SHOWN, orderBy: { createdAt: "asc" } });
}

export type Person = Awaited<ReturnType<typeof getPeople>>[number];

export function getPerson(id: string): Promise<Person | null> {
  return db.user.findUnique({ where: { id }, select: SHOWN });
}

export function findByEmail(email: string): Promise<Person | null> {
  return db.user.findFirst({ where: withEmail(email), select: SHOWN });
}

/** Only for checking who's signing in. */
export function findPasswordOf(email: string) {
  return db.user.findFirst({
    where: withEmail(email),
    select: { id: true, email: true, password: true },
  });
}
