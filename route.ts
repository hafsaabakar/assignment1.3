export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message || typeof message !== "string") {
      return Response.json({ error: "Invalid message" }, { status: 400 });
    }
    return Response.json({ reply: `You said: ${message}` });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
