import { router } from "./trpc";
import { usersRouter } from "./routers/users";
import { announcementsRouter } from "./routers/announcements";

export const appRouter = router({
  ...announcementsRouter,
  ...usersRouter,
});

export type AppRouter = typeof appRouter;
