import { ai, MODEL } from "@/lib/ai";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message || typeof message !== "string") {
      return Response.json({ error: "Invalid message" }, { status: 400 });
    }

    const interaction = await ai.interactions.create({
      model: MODEL,
      input: message,
    });

    return Response.json({ reply: interaction.output_text });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
