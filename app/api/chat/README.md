# Assignment 1.3 Project

## Assignment 1.3

### 1. What appeared on the screen while waiting
While waiting for the server response, the screen displayed **"Thinking..."** below the messages, and the **Send** button was disabled so the same message could not be sent twice.

### 2. What the screen showed on error (Status 500)
When `app/api/chat/route.ts` was temporarily updated to return HTTP status `500`, `response.ok` was `false`. The client caught the error and displayed:
**`Assistant: Something went wrong. Please try again.`**

### 3. Whether a new message was sent after the error
**Yes.** After the error appeared, the `finally` block set `busy` back to `false` and re-enabled the **Send** button. Once the route was restored to the normal echo handler (`You said: ...`), sending a new message worked properly and returned **`Assistant: You said: hello`**.

### Key checks
- Empty or whitespace-only messages are blocked by `const message = text.trim(); if (!message || busy) return;`.
- The **Send** button stays disabled while `busy` is `true` to prevent duplicate clicks.
- Users can send a new message after an error because `setBusy(false)` runs inside `finally`.
