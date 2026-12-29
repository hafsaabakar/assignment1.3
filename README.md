# Karachi Gadgets Support Assistant

A simple AI-powered customer support chatbot built with Next.js, React, TypeScript and Gemini. The project demonstrates chat interface improvements, AI integration and conversation memory.

## Technologies Used

- Next.js
- React
- TypeScript
- Gemini API
- JavaScript
- CSS
- Environment Variables

---

# Assignment 1.3 – Improve the Chat Interface

## Objective

Improve the chatbot interface and make the chat experience more user-friendly.

## Changes Made

1. Added a **Thinking...** message while the assistant is generating a response.
2. Prevented users from sending empty messages.
3. Disabled the Send button while a request is being processed.
4. Added error handling for server errors.
5. Allowed users to send another message after an error.
6. Improved the chat interface and message handling.

## Testing

- Empty messages are not sent.
- The Send button is disabled while the assistant is busy.
- The Thinking... indicator appears during processing.
- Server errors are handled and displayed.
- Users can continue chatting after an error.

**Result:** Assignment 1.3 completed successfully.

---

# Assignment 1.4 – Connect Gemini API

## Objective

Connect the chatbot to Gemini so it can generate real AI responses instead of using fixed replies.

## Changes Made

1. Connected the Gemini API.
2. Configured the API key using an environment variable.
3. Integrated Gemini into the chat API route.
4. Enabled the assistant to generate responses to user messages.
5. Tested repeated questions to observe response differences.

## Testing

### Test 1 – Same Question Three Times

Question: What is Karachi Gadgets?

Response 1: [Add actual response]

Response 2: [Add actual response]

Response 3: [Add actual response]

**Observation:** [Write whether the responses were identical or different.]

### Test 2 – Karachi Gadgets Information

Question: What is the return policy of Karachi Gadgets?

Response: [Add the actual Gemini response.]

**Observation:** [Explain whether the assistant provided correct information, or admitted that it did not know.]

**Result:** Assignment 1.4 completed successfully.

---

# Assignment 1.7 – Conversation Memory

## Objective

Add conversation memory so the assistant can remember previous messages within the same conversation.

## Changes Made

1. Added a conversation ID state in the frontend.
2. Sent the conversation ID with each chat request.
3. Used the previous interaction ID to maintain conversation context.
4. Updated the conversation ID after every successful response.
5. Added a New Chat button.
6. Configured New Chat to clear previous messages and reset the conversation ID.
7. Included the system prompt in every API request.

## Testing

### Test 1 – Remembering Information

First message:

Mera naam Sana hai.

Second message:

Mera naam kya hai?

Expected result: The assistant should remember the name Sana and reply accordingly.

Actual response: [Add your actual response.]

### Test 2 – New Chat

1. Click the New Chat button.
2. Start a fresh conversation.
3. Ask: Mera naam kya hai?

Expected result: The assistant should not remember the name from the previous conversation.

Actual response: [Add your actual response.]

## Final Observation

Conversation memory should work within the same conversation. When the user starts a New Chat, the previous conversation ID and messages are cleared, so the new conversation starts without the previous chat history.

**Result:** [Complete after testing.]

---

# Project Structure

```text
assignment1.3/
│
├── lib/
│   ├── ai.ts
│   └── prompt.ts
│
├── page.tsx
├── route.ts
├── README.md
└── Karachi Gadgets Support Assistant.html
```

# Environment Setup

Create a `.env.local` file in the project root and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Keep your API key private. Do not upload `.env.local` to GitHub.

# Conclusion

This project demonstrates the development of an AI-powered customer support assistant, including an improved chat interface, Gemini API integration and conversation memory.

The assignments build on one another to make the chatbot more interactive, intelligent and capable of maintaining conversation context.

## Assignment 1.8: Streaming and Error Handling

### 1. Streaming

I implemented streaming using the Google Gemini SDK. The assistant's response appeared gradually in small text sections instead of waiting for the complete response. This made the chat feel more responsive.

### 2. Error Handling

I tested failure handling by temporarily adding an intentional error after receiving the first text section.

The application displayed an error message instead of freezing. The page remained responsive, and I could send another message.

After completing the test, I removed the intentional error from the final code.

### 3. Why Does the Page Need a Buffer?

The page needs a buffer because streamed data can arrive in incomplete chunks. The buffer stores unfinished data until a complete line is available to process.

### 4. Final Result

- Streaming implementation added.
- Assistant responses displayed gradually.
- Error handling implemented.
- Page remains responsive after an error.
- New Chat button retained.
- Intentional test error removed from the final code.
