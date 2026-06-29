import Anthropic from "@anthropic-ai/sdk";
import { getServerEnv } from "./env";

/**
 * Default model for Afi's AI features. Opus 4.8 is the most capable Claude
 * model; revisit per-feature in Phase 1 (cost vs. quality) — Sonnet 4.6 is the
 * cheaper default for high-volume paths.
 */
export const DEFAULT_MODEL = "claude-opus-4-8";

/**
 * Server-only Anthropic client factory. Not called in Phase 0 — wired here so
 * the Phase 1 (AFI-3) vertical slice has a single, env-validated entry point.
 */
export function createAnthropicClient(): Anthropic {
  const { ANTHROPIC_API_KEY } = getServerEnv();
  return new Anthropic({ apiKey: ANTHROPIC_API_KEY });
}
