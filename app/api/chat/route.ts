
import { runChat } from "@/lib/chat";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const message =
    typeof body?.message === "string" ? body.message.trim() : "";

  const conversationId =
    typeof body?.conversationId === "string"
      ? body.conversationId
      : undefined;

  if (!message || message.length > 4000) {
    return Response.json(
      { error: "Please type a valid message." },
      { status: 400 }
    );
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: unknown) => {
        controller.enqueue(
          encoder.encode(JSON.stringify(data) + "\n")
        );
      };

      try {
        for await (const part of runChat(message, conversationId)) {
          send(part);
        }
      } catch (error) {
        console.error("Streaming error:", error);

        send({
          type: "error",
          message: "Something went wrong. Please try again.",
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
    },
  });
}
