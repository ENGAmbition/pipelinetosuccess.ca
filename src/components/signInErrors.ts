export const TOO_MANY_TRIES = "TooManyTries";

const MESSAGES: Record<string, string> = {
  [TOO_MANY_TRIES]: "That's too many tries. Wait 15 minutes and try again.",
  CredentialsSignin: "That email or password isn't right.",
};

export function getSignInMessage(error: string): string {
  return MESSAGES[error] ?? "That didn't work. Try again in a minute.";
}
