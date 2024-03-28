import { Prisma } from "@/lib/prisma";
import { publicProcedure } from "../trpc";
import { z } from "zod";
import { Permission } from "@/types/permission";
import { v4 as uuidv4 } from "uuid";

export const usersRouter = {
  /**
   * Create a new announcement.
   */
  createAnnouncement: publicProcedure
    .input(
      z.object({
        auth: z.string(),
        email: z.string(),
        announcement: z.object({ title: z.string(), content: z.string() }),
      }),
    )
    .mutation(async ({ input }) => {
      // Verify that the user with the "auth" secret has the admin permission
      // access the announcement via input.announcement
    }),

  /**
   * Update an announcement.
   */
  updateAnnouncement: publicProcedure
    .input(
      z.object({
        auth: z.string(),
        email: z.string(),
        announcement: z.object({
          id: z.string(),
          title: z.string(),
          content: z.string(),
        }),
      }),
    )
    .mutation(async ({ input }) => {
      // Verify that the user with the
    }),

  /**
   * Delete an announcement.
   */
  deleteAnnouncement: publicProcedure
    .input(
      z.object({
        auth: z.string(),
        email: z.string(),
        announcement: z.object({ id: z.string() }),
      }),
    )
    .mutation(async ({ input }) => {
      // Verify that the user with the
    }),
};
