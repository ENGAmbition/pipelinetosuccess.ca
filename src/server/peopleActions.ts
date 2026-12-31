"use server";

import { Prisma } from "@prisma/client";
import { refresh } from "next/cache";
import { z } from "zod";
import { type Result } from "@/components/forms/useAction";
import { LIMITS } from "@/content/limits";
import { getAdmin, getMe } from "./auth";
import { db } from "./db";
import { NOT_ALLOWED } from "./messages";
import { hashPassword, makeTemporaryPassword } from "./passwords";
import { findByEmail, getPerson } from "./people";
import { ADMIN, isPending, isSuperadmin, PENDING } from "./permissions";

export interface AddedPerson extends Result {
  /** Shown once, to whoever added them. */
  password?: string;
  email?: string;
}

const TAKEN: AddedPerson = { error: "They're already on the list." };
const ALREADY_THERE = "P2002";

const Email = z.string().trim().toLowerCase().max(LIMITS.email).pipe(z.email());
const Password = z
  .string()
  .min(LIMITS.shortestPassword)
  .refine((password) => Buffer.byteLength(password) <= LIMITS.longestPassword);

function isAlreadyThere(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === ALREADY_THERE
  );
}

export async function addPerson(typed: string): Promise<AddedPerson> {
  const admin = await getAdmin();

  if (!admin) {
    return NOT_ALLOWED;
  }

  const { data: email, success } = Email.safeParse(typed);

  if (!success) {
    return { error: "That email doesn't look right." };
  }

  if (await findByEmail(email)) {
    return TAKEN;
  }

  const password = makeTemporaryPassword();

  try {
    await db.user.create({
      data: {
        email,
        createdBy: admin.email,
        password: await hashPassword(password),
        permissions: [PENDING],
      },
    });
  } catch (error) {
    if (isAlreadyThere(error)) {
      return TAKEN;
    }

    throw error;
  }

  refresh();

  return { email, password };
}

/** Gives you the person if this admin's allowed to change them. Nobody can change themselves or a superadmin. */
async function getChangeable(id: string) {
  const [admin, person] = await Promise.all([
    getAdmin(),
    getPerson(String(id)),
  ]);

  if (!admin || !person || person.id === admin.id || isSuperadmin(person)) {
    return null;
  }

  return person;
}

export async function setAdmin(id: string, isOn: boolean): Promise<Result> {
  const person = await getChangeable(id);

  if (!person || isPending(person)) {
    return NOT_ALLOWED;
  }

  await db.user.update({
    where: { id: person.id },
    data: { permissions: isOn === true ? [ADMIN] : [] },
  });
  refresh();

  return {};
}

export async function removePerson(id: string): Promise<Result> {
  const person = await getChangeable(id);

  if (!person) {
    return NOT_ALLOWED;
  }

  await db.user.deleteMany({ where: { id: person.id } });
  refresh();

  return {};
}

/** Swaps the temporary password for their own, which is what lets them in. */
export async function activate(form: FormData): Promise<Result> {
  const me = await getMe();

  if (!me || !isPending(me)) {
    return NOT_ALLOWED;
  }

  const { data: password, success } = Password.safeParse(form.get("password"));

  if (!success) {
    return {
      error: `Use at least ${LIMITS.shortestPassword} characters, and no more than ${LIMITS.longestPassword}.`,
    };
  }

  await db.user.update({
    where: { id: me.id },
    data: { password: await hashPassword(password), permissions: [ADMIN] },
  });

  return { message: "You're all set." };
}
