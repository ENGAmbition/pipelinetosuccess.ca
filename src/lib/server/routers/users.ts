import { Prisma } from "@/lib/prisma";
import { publicProcedure } from "../trpc";
import { z } from "zod";
import { Permission } from "@/types/permission";
import { v4 as uuidv4 } from "uuid";
import { hasAdminPermissions } from "@/lib/utils/permissions";
import { User } from "next-auth";
import { userConfig } from "@/lib/config";

export const usersRouter = {
  getManyUsers: publicProcedure
    .input(z.object({ auth: z.string() }))
    .mutation(async ({ input }) => {
      const user = await Prisma.getUserBySecret(input.auth);

      if (!user || !hasAdminPermissions(user.permissions)) {
        throw new Error("Unauthorized");
      }

      const users = await Prisma.getAllUsersSecure();

      return { users };
    }),

  deleteUser: publicProcedure
    .input(z.object({ auth: z.string(), userId: z.string() }))
    .mutation(async ({ input }) => {
      const user = await Prisma.getUserBySecret(input.auth);

      if (!user || !hasAdminPermissions(user.permissions)) {
        throw new Error("Unauthorized");
      }

      const deletedUser = await Prisma.deleteUser(input.userId);

      if (!deletedUser) {
        throw new Error("Failed to delete user");
      }

      return { user: deletedUser };
    }),

  /**
   * Update an users permissions.
   *
   * We must first check if the user has the ADMIN permission. If they do, we can update the
   * permissions of the user. If they do not, we must return an error.
   */
  updatePermissions: publicProcedure
    .input(z.object({ userId: z.string(), permissions: z.array(z.string()) }))
    .mutation(async ({ input }) => {
      const user = await Prisma.getUserPermissionsById(input.userId);
      if (!user) {
        throw new Error("User not found");
      }

      if (user.permissions.includes(Permission.SUPERADMIN)) {
        throw new Error("Cannot update permissions for a super admin.");
      }

      const updatedUser = await Prisma.updateUserPermissions(
        input.userId,
        input.permissions,
      );

      if (!updatedUser) {
        throw new Error("Failed to update permissions");
      }

      return { user: updatedUser };
    }),

  /**
   * Get an user by their email. This is unsecure because it also fetches the users
   * password. This tRPC endpoint is only for the next-auth credentials provider.
   */
  getUserByEmailUnsecure: publicProcedure
    .input(z.object({ email: z.string() }))
    .mutation(async ({ input }) => {
      const user = await Prisma.getUserByEmailUnsecure(input.email);

      return { user };
    }),

  /**
   * Add a new user. This let's an admin add a new user to the database.
   *
   * It will generate a random password for the user and send it to their email.
   */
  createUser: publicProcedure
    .input(z.object({ auth: z.string(), email: z.string() }))
    .mutation(async ({ input }) => {
      // Verify that the user with the "auth" secret has the admin permission
      const authUser = await Prisma.getUserBySecret(input.auth);
      if (!authUser) {
        throw new Error("Unauthorized");
      }

      if (!hasAdminPermissions(authUser.permissions)) {
        throw new Error("Unauthorized");
      }

      // Create the user in the database
      const user = await Prisma.createUser({
        email: input.email,
        createdBy: authUser.email,
      });

      if (!user || !user.data) {
        throw new Error("Failed to create user");
      }

      // return the newly created user (this includes the generated password)
      return {
        user: {
          ...user,
          data: user.data as User,
        },
      };
    }),

  activateAccount: publicProcedure
    .input(z.object({ auth: z.string(), password: z.string() }))
    .mutation(async ({ input }) => {
      const user = await Prisma.getUserBySecret(input.auth);
      if (!user) {
        throw new Error("User not found");
      }

      if (!user.permissions.includes(Permission.PENDING_ACTIVATION)) {
        throw new Error("User is not pending activation");
      }

      const hashedPassword = await userConfig.passwordHashFunction(
        input.password,
        userConfig.passwordSaltRounds,
      );

      const updatedUser = await Prisma.activateUserAccount({
        email: user.email,
        newPassword: hashedPassword,
      });

      if (!updatedUser) {
        throw new Error("Failed to update password");
      }

      return { user: updatedUser };
    }),
};
