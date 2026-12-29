import { ai, MODEL } from "@/lib/ai";
import { SYSTEM_PROMPT } from "@/lib/prompt";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";
    const conversationId =
      typeof body?.conversationId === "string" && body.conversationId.trim()
        ? body.conversationId
        : undefined;

    if (!message) {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const interaction = await ai.interactions.create({
      model: MODEL,
      system_instruction: SYSTEM_PROMPT,
      input: message,
      previous_interaction_id: conversationId,
    });

    return Response.json({
      reply: interaction.output_text ?? "No response received from Gemini.",
      conversationId: interaction.id,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
