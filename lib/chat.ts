import { ai, MODEL } from "@/lib/ai";
import { SYSTEM_PROMPT } from "@/lib/prompt";
import { runTool, tools } from "@/lib/tools";

const MAX_ROUNDS = 5;

export async function* runChat(message: string, previousId?: string) {
  let input: any = message;
  let previous = previousId;

  for (let round = 0; round < MAX_ROUNDS; round++) {
    const stream = await ai.interactions.create(
      {
        model: MODEL,
        system_instruction: SYSTEM_PROMPT,
        tools,
        input,
        previous_interaction_id: previous,
        generation_config: { max_output_tokens: 1000 },
        stream: true,
      },
      { timeout: 30_000, maxRetries: 2 },
    );

    const calls = new Map<
      number,
      { id: string; name: string; args: unknown; json: string }
    >();

    for await (const event of stream) {
      if (event.event_type === "error") {
        throw new Error(event.error?.message ?? "The AI stream failed");
      }

      if (
        event.event_type === "step.start" &&
        event.step.type === "function_call"
      ) {
        calls.set(event.index, {
          id: event.step.id,
          name: event.step.name,
          args: event.step.arguments,
          json: "",
        });
      }

      if (event.event_type === "step.delta") {
        if (event.delta.type === "text") {
          yield { type: "text" as const, text: event.delta.text };
        }
        if (event.delta.type === "arguments_delta") {
          const call = calls.get(event.index);
          if (call) call.json += event.delta.arguments ?? "";
        }
      }

      if (event.event_type === "interaction.completed") {
        previous = event.interaction.id;
      }
    }

    if (calls.size === 0) {
      yield { type: "done" as const, conversationId: previous };
      return;
    }

    input = await Promise.all(
      [...calls.values()].map(async (call) => ({
        type: "function_result" as const,
        name: call.name,
        call_id: call.id,
        result: JSON.stringify(
          await runTool(
            call.name,
            call.json ? JSON.parse(call.json) : call.args,
          ),
        ),
      })),
    );
  }

  throw new Error("The assistant used too many tool rounds");
}
