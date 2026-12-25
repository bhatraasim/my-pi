import { createOpenAICompat } from "./providers/openai.provider-compact.ts";
import type { Provider } from "./types.ts";

export type * from "./types.ts";
export { createOpenAICompat } from "./providers/openai.provider-compact.ts";

/**
 * Reads provider config from env (never hardcode the key in source):
 *   GROQ_API_KEY (or OPENAI_API_KEY)   required
 *   OPENAI_BASE_URL                    default https://api.groq.com/openai/v1
 *   AGENT_MODEL                        default openai/gpt-oss-20b
 */
export function getProvider(): Provider {
  const apiKey = process.env.GROQ_API_KEY ?? process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("Set GROQ_API_KEY (or OPENAI_API_KEY) before running.");
  }
  return createOpenAICompat(
    "groq",
    process.env.OPENAI_BASE_URL ?? "https://api.groq.com/openai/v1",
    apiKey,
    process.env.AGENT_MODEL ?? "openai/gpt-oss-20b",
  );
}
