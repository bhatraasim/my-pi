import { AgentOptions, readTool, runAgent , editTool } from "@my-agent/agent";
import { createOpenAICompat, type Message } from "@my-agent/ai";
import { getProvider } from "@my-agent/ai"

export { runAgent, readTool };
export type { AgentEvent, AgentOptions } from "@my-agent/agent";



/**
 * Provider configuration comes from env so the CLI does not hardcode a vendor:
 *   OPENAI_API_KEY=sk-...  (required)
 *   OPENAI_BASE_URL=https://api.openai.com/v1  (optional, for compatible APIs)
 *   AGENT_MODEL=gpt-4o-mini  (optional)
 */

export const provider = getProvider()
const model = provider.defaultModel;

/** CLI entrypoint: one user prompt -> agent loop -> print streaming output. */
export async function main(argv: string[]): Promise<void> {
  const input = argv.join(" ").trim();
  if (!input) {
    console.error("usage: my-agent <prompt>");
    process.exitCode = 1;
    return;
  }

  const messages: Message[] = [{ role: "user", content: input }];

  const opts:AgentOptions = {
    provider,
    system: "You are a helpful coding agent.  .",
    messages:messages,
    tools: [readTool , editTool],
    model: process.env.AGENT_MODEL ?? provider.defaultModel,
    onEvent(event) {
    if (event.type === "text") process.stdout.write(event.delta);
    else if (event.type == "tool_start") console.log(`\n ${event.call.name}`);
    else if (event.type == "tool_end") {
      const lines = event.result.split("\n").length;
      console.log(`\n ${event.isError ? event.result : lines}`);
    } else if (event.type === "turn_end") {
      const { usage, stopReason } = event.message;
      console.log(
        `\n\n  ${provider.name} ... ${model} ... ${usage.input} ... ${usage.output} ... ${stopReason}`,
      );
    }
  },

  }

  await runAgent(opts)
    
}
