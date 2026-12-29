# Karachi Gadgets Support Assistant

This repository contains the same support-assistant project used for Assignments 1.3, 1.4, and 1.7.

## Assignment 1.3

- **Waiting state:** The chat screen displayed `Thinking...` while the assistant was preparing a response.
- **Send button:** The Send button was disabled while a request was in progress.
- **Status 500 error output:** The screen displayed `Something went wrong. Please try again.`.
- **New message after error:** A new message could be sent after the error state cleared.

## Assignment 1.4

### Repeated question (3 times)

- **Prompt:** Explain an API in one sentence.
- **Response 1:** [Paste your actual first Gemini response here.]
- **Response 2:** [Paste your actual second Gemini response here.]
- **Response 3:** [Paste your actual third Gemini response here.]
- **What changed:** [Write one sentence comparing the three actual responses.]

### Karachi Gadgets question

- **Question:** What is the price of a power bank at Karachi Gadgets?
- **Response:** [Paste your actual Gemini response here.]
- **Why this happened:** [Explain what the model did not know or got wrong, based on the actual response.]

## Assignment 1.7

### Conversation memory test

- **First message:** `Mera naam Sana hai`
- **Follow-up question:** `Mera naam kya hai?`
- **Assistant's answer before New Chat:** [Paste the actual answer from your test.]

### New Chat test

- **Action:** Clicked the New chat button. It cleared the messages and reset the conversation ID.
- **Question after New Chat:** `Mera naam kya hai?`
- **Assistant's answer after New Chat:** [Paste the actual answer from your test.]

### Implementation notes

- The browser stores the current conversation ID in React state.
- Each chat request sends the message and current conversation ID to `/api/chat`.
- The API route sends the system prompt with every Gemini request.
- Gemini's returned interaction ID is saved as the conversation ID for the next message.
- New chat clears both the visible messages and the saved conversation ID.
- The Gemini API key must stay in `.env.local` and must not be committed to GitHub.
