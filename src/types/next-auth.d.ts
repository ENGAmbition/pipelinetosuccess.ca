import { type Permission } from "@/types/permission";
import { type Announcement } from "@/types/announcement";
import "next-auth";

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface User {
    id: string;
    secret: string;
    email: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    password: string;
    permissions: Permission[];
  }

  interface Session {
    user: User;
  }
}
