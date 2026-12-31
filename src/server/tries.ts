import "server-only";

const MOST_TRIES = 10;
const FORGET_AFTER = 15 * 60 * 1000;
const MOST_REMEMBERED = 5000;

interface Tries {
  count: number;
  startedAt: number;
}

/** Each running copy of the server keeps its own count, so this slows guessing down more than it stops it. */
const tries = new Map<string, Tries>();

function forgetOldTries(now: number): void {
  for (const [key, { startedAt }] of tries) {
    if (now - startedAt > FORGET_AFTER) {
      tries.delete(key);
    }
  }
}

/** Counts a try, and says whether they still get to have it. */
export function takeTry(key: string): boolean {
  const now = Date.now();

  if (tries.size > MOST_REMEMBERED) {
    forgetOldTries(now);
  }

  const before = tries.get(key);
  const isFresh = !before || now - before.startedAt > FORGET_AFTER;
  const current = isFresh ? { count: 0, startedAt: now } : before;

  current.count += 1;
  tries.set(key, current);

  return current.count <= MOST_TRIES;
}

export function forgetTries(key: string): void {
  tries.delete(key);
}
