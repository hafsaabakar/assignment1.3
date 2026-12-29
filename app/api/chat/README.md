# Assignment 1.3 Project

## Assignment 1.3

### What appeared on the screen while waiting
While waiting for the server response, the screen displayed **"Thinking..."** below the messages, and the **Send** button was disabled so the same message could not be sent twice.

### What the screen showed on error (status 500) and whether a new message worked afterwards
When the route returned status `500`, `response.ok` was `false`, so the chat caught the error and displayed:
**`Assistant: Something went wrong. Please try again.`**

After the error, the `finally` block set `busy` back to `false`, the **Send** button became enabled again, and sending a new message worked normally once the route was restored.

### Key checks
- Empty or whitespace-only messages are blocked by `const message = text.trim(); if (!message || busy) return;`.
- The **Send** button is disabled while `busy` is `true` to prevent duplicate requests.
- Users can send a new message after an error because `setBusy(false)` runs inside `finally`.
