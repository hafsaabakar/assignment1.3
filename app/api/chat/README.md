## Assignment 1.3

### What appeared on the screen while waiting
While waiting for `/api/chat`, the UI showed **"Thinking..."** and disabled the **Send** button so duplicate requests could not be sent.

### Status 500 test & response handling
1. Temporarily updated `app/api/chat/route.ts` to return status `500` (`new Response("Server error", { status: 500 })` or `Response.json({ error: "Server error" }, { status: 500 })`).
2. On the client (`app/page.tsx`), `fetch("/api/chat")` returned `!response.ok`, threw an error into `catch`, and displayed:
   **`Assistant: Something went wrong. Please try again.`**
3. `finally` reset `busy` to `false`, re-enabling the **Send** button.

### Route restoration & follow-up message
Restored `app/api/chat/route.ts` back to the echo handler (`return Response.json({ reply: \`You said: \${message}\` })`). After restoration, sending a new message (e.g. `"hello"`) worked and returned `"Assistant: You said: hello"`.
