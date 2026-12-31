import "server-only";
import { randomBytes } from "node:crypto";
import { compare, hash } from "bcryptjs";

const ROUNDS = 12;
const TEMPORARY_BYTES = 12;

/** Checked when there's no such person, so that takes just as long as a wrong password. */
const nobody = hash(randomBytes(TEMPORARY_BYTES).toString("hex"), ROUNDS);

export function hashPassword(password: string): Promise<string> {
  return hash(password, ROUNDS);
}

export async function checkPassword(
  password: string,
  saved: string | undefined,
): Promise<boolean> {
  const isRight = await compare(password, saved ?? (await nobody));

  return saved !== undefined && isRight;
}

export function makeTemporaryPassword(): string {
  return randomBytes(TEMPORARY_BYTES).toString("base64url");
}
