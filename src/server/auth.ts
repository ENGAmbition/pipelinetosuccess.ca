import "server-only";
import { type NextAuthOptions, getServerSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { redirect } from "next/navigation";
import { cache } from "react";
import { TOO_MANY_TRIES } from "@/components/signInErrors";
import { checkPassword } from "./passwords";
import { findPasswordOf, getPerson, type Person } from "./people";
import { isAdmin, isPending } from "./permissions";
import { forgetTries, takeTry } from "./tries";

const SIGN_IN = "/auth/signin";
const ACTIVATE = "/auth/activate";

async function checkSignIn(typed: string, password: string) {
  const email = typed.trim();
  const key = email.toLowerCase();

  if (!takeTry(key)) {
    throw new Error(TOO_MANY_TRIES);
  }

  const person = await findPasswordOf(email);

  if (!(await checkPassword(password, person?.password)) || !person) {
    return null;
  }

  forgetTries(key);

  return { id: person.id, email: person.email };
}

export const authOptions: NextAuthOptions = {
  pages: { signIn: SIGN_IN, error: SIGN_IN },
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: (credentials) =>
        credentials?.email && credentials.password
          ? checkSignIn(credentials.email, credentials.password)
          : null,
    }),
  ],
  callbacks: {
    // The id, so somebody added later with the same email doesn't get an old session
    session: ({ session, token }) => ({
      ...session,
      user: { ...session.user, id: token.sub },
    }),
  },
};

/** Whoever's signed in, straight from the database, so taking someone off works right away. */
export const getMe = cache(async (): Promise<Person | null> => {
  const session = await getServerSession(authOptions);
  const id = (session?.user as { id?: string } | undefined)?.id;

  return id ? getPerson(id) : null;
});

/** For actions: gives you the admin, or nothing if that's not who's asking. */
export async function getAdmin(): Promise<Person | null> {
  const me = await getMe();

  return me && isAdmin(me) ? me : null;
}

/** For pages: sends everybody else somewhere they can sort it out. */
export async function requireAdmin(): Promise<Person> {
  const me = await getMe();

  if (!me) {
    redirect(SIGN_IN);
  }

  if (isPending(me)) {
    redirect(ACTIVATE);
  }

  if (!isAdmin(me)) {
    redirect(SIGN_IN);
  }

  return me;
}
