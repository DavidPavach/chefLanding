import type { ZodError } from "zod";

export const zodToMessage = (err: ZodError) => {
  // Show first error, clean + short
  const first = err.issues[0];
  const field = first?.path?.join(".") || "form";
  return `${field}: ${first.message}`;
};
