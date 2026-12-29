import { z } from "zod";
import { ai, MODEL } from "@/lib/ai";

const ticketSchema = z.object({
  category: z.enum(["order", "return", "product", "other"]),
  urgent: z.boolean(),
  summary: z.string().describe("One short sentence"),
  orderId: z.string().nullable().describe("Order number, or null if not given"),
  language: z
    .enum(["English", "Urdu", "Roman Urdu", "other"])
    .describe("Language used in the customer's message"),
  phone: z
    .string()
    .nullable()
    .describe("Phone number if explicitly given in the message, otherwise null"),
});

export async function POST(request: Request) {
  const { message } = await request.json();
  if (typeof message !== "string" || !message.trim()) {
    return Response.json({ error: "Please send a message." }, { status: 400 });
  }

  const interaction = await ai.interactions.create({
    model: MODEL,
    system_instruction:
      "Turn the customer's message into a support ticket. Detect the language as English, Urdu, Roman Urdu, or other. If orderId or phone is not explicitly provided, return null—never invent values.",
    input: message,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: z.toJSONSchema(ticketSchema),
    },
  });

  let data: unknown = null;
  try {
    data = JSON.parse(interaction.output_text ?? "");
  } catch {
    // Not valid JSON. The check below catches it.
  }

  const ticket = ticketSchema.safeParse(data);
  if (!ticket.success) {
    return Response.json(
      { error: "Could not read that message." },
      { status: 502 }
    );
  }
  return Response.json(ticket.data);
}
