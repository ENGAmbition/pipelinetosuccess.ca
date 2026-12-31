/** Checked in the browser and again on the server. */
export const LIMITS = {
  title: 100,
  content: 2000,
  email: 254,
  shortestPassword: 8,
  /** bcrypt ignores everything after this. */
  longestPassword: 72,
};
