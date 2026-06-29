import { z } from "zod";

/**
 * Server-only environment schema. Parsed lazily via {@link getServerEnv} so a
 * missing key fails loudly at first use (e.g. an API route) rather than
 * silently. Never import this into client components — keys must stay
 * server-side. Phase 0 only needs NODE_ENV; ANTHROPIC_API_KEY is validated
 * here so Phase 1 (AFI-3) gets a clear error if it is unset.
 */
const serverEnvSchema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1, "ANTHROPIC_API_KEY is required"),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function getServerEnv(
  source: Record<string, string | undefined> = process.env,
): ServerEnv {
  const parsed = serverEnvSchema.safeParse(source);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid server environment — ${details}`);
  }
  return parsed.data;
}
