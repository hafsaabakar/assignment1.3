import { ai, MODEL } from "@/lib/ai";
import { SYSTEM_PROMPT } from "@/lib/prompt";

export async function* runChat(
  message: string,
  previousId?: string
) {
  const stream = await ai.interactions.create({
    model: MODEL,
    system_instruction: SYSTEM_PROMPT,
    input: message,
    previous_interaction_id: previousId,
    stream: true,
  });

  for await (const event of stream) {
    if (event.event_type === "error") {
      throw new Error(event.error?.message ?? "The AI stream failed");
    }

    if (
      event.event_type === "step.delta" &&
      event.delta.type === "text"
    ) {
      yield { type: "text" as const, text: event.delta.text };
    }

    if (event.event_type === "interaction.completed") {
      yield {
        type: "done" as const,
        conversationId: event.interaction.id,
      };
    }
  }
}
