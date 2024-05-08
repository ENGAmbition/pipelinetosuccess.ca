import { Prisma } from "@/lib/prisma";
import { publicProcedure } from "../trpc";
import { z } from "zod";
import { Permission } from "@/types/permission";
import { v4 as uuidv4 } from "uuid";
import { hasAdminPermissions } from "@/lib/utils/permissions";

export const announcementsRouter = {
  getAllAnnouncementsQuery: publicProcedure.query(async ({ input }) => {
    return await Prisma.getAnnouncements();
  }),

  getAllAnnouncementsMutation: publicProcedure.mutation(async ({ input }) => {
    return await Prisma.getAnnouncements();
  }),

  getAnnouncementQuery: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return await Prisma.getAnnouncementById(input.id);
    }),

  getAnnouncementMutation: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      return await Prisma.getAnnouncementById(input.id);
    }),

  /**
   * Create a new announcement.
   */
  createAnnouncement: publicProcedure
    .input(
      z.object({
        auth: z.string(),
        announcement: z.object({ title: z.string(), content: z.string() }),
      }),
    )
    .mutation(async ({ input }) => {
      // Verify that the user with the "auth" secret has the admin permission
      // access the announcement via input.announcement
      const user = await Prisma.getUserBySecret(input.auth);

      if (!user || !hasAdminPermissions(user.permissions)) {
        throw new Error("Unauthorized");
      }

      // Create the announcement
      const announcement = await Prisma.createAnnouncement({
        title: input.announcement.title,
        content: input.announcement.content,
        author: user.email,
        id: uuidv4(),
      });

      if (!announcement) {
        throw new Error("Failed to create announcement");
      }

      return announcement;
    }),

  /**
   * Update an announcement.
   */
  updateAnnouncement: publicProcedure
    .input(
      z.object({
        auth: z.string(),
        announcement: z.object({
          id: z.string(),
          title: z.string(),
          content: z.string(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      // Verify that the user with the "auth" secret has the admin permission
      // access the announcement via input.announcement
      const user = await Prisma.getUserBySecret(input.auth);

      if (!user || !hasAdminPermissions(user.permissions)) {
        throw new Error("Unauthorized");
      }

      // Update the announcement
      const announcement = await Prisma.updateAnnouncement({
        id: input.announcement.id,
        title: input.announcement.title,
        content: input.announcement.content,
      });

      if (!announcement) {
        throw new Error("Failed to update announcement");
      }

      return announcement;
    }),

  /**
   * Delete an announcement.
   */
  deleteAnnouncement: publicProcedure
    .input(
      z.object({
        auth: z.string(),
        announcement: z.object({ id: z.string() }),
      }),
    )
    .mutation(async ({ input }) => {
      // Verify that the user with the "auth" secret has the admin permission
      // access the announcement via input.announcement
      const user = await Prisma.getUserBySecret(input.auth);

      if (!user || !hasAdminPermissions(user.permissions)) {
        throw new Error("Unauthorized");
      }

      // Delete the announcement
      const announcement = await Prisma.deleteAnnouncement(
        input.announcement.id,
      );

      if (!announcement) {
        throw new Error("Failed to delete announcement");
      }

      return announcement;
    }),
};
