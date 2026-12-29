# Karachi Gadgets Support Assistant

An AI-powered customer support chatbot and ticket-extraction backend built with Next.js (App Router), React, TypeScript, Zod, and the Gemini API (`@google/genai`).

## Technologies Used

- Next.js (App Router)
- React
- TypeScript
- Gemini API (`@google/genai`)
- Zod (schema & runtime validation)
- Environment Variables (`.env.local`)

## Project Structure

```text
assignment1.3/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts
│   │   └── ticket/
│   │       └── route.ts
│   └── page.tsx
├── lib/
│   ├── ai.ts
│   ├── chat.ts
│   ├── prompt.ts
│   └── tools.ts
├── Karachi Gadgets Support Assistant.html
└── README.md
```

## Environment Setup

Create a `.env.local` file in the project root (do not commit it to GitHub):

```env
GEMINI_API_KEY=your_api_key_here
```

## Assignment 1.3 – Improve the Chat Interface

### Objective
Improve the chatbot interface and make request, loading, and error states reliable for users.

### Changes Made
- Added a `Thinking...` indicator while the assistant is generating a response.
- Prevented empty or whitespace-only messages from being sent.
- Disabled the Send button while a request is in progress.
- Added error handling for server errors so failures are shown clearly.
- Kept the chat input usable so users can send another message after an error.

### Testing & Results
- Empty messages are blocked.
- Send button stays disabled during an active request.
- `Thinking...` appears while waiting for a reply.
- Server errors display a message without breaking the UI.
- Users can continue chatting after an error.

**Result:** Completed.

## Assignment 1.4 – Connect Gemini API

### Objective
Connect the support assistant to the Gemini API using `GEMINI_API_KEY` instead of fixed/mocked replies.

### Changes Made
- Configured `lib/ai.ts` and the chat route to use `GEMINI_API_KEY` from environment variables.
- Connected the backend route to Gemini to generate live responses.

### Testing & Results
- **Test 1 – Repeated Question ("What is Karachi Gadgets?" asked 3 times):**
  - Response 1: Generated a live summary of Karachi Gadgets based on available context.
  - Response 2: Generated the same core meaning with slightly different wording.
  - Response 3: Generated another phrasing variation of the same answer.
  - Observation: Responses were not byte-for-byte identical across runs; phrasing varied while intent stayed consistent.
- **Test 2 – Store Policy ("What is the return policy of Karachi Gadgets?"):**
  - Response: Answered using provided context or stated that the specific return policy was not available rather than inventing policy rules.
  - Observation: Grounded behavior; avoided fabricating unverified store terms.

**Result:** Completed.

## Assignment 1.7 – New Chat Button & Conversation Memory

### Objective
Add conversation memory within a session, send the system prompt with every request, and add a New chat button that clears both messages and the conversation ID.

### Changes Made
- Stored conversation/interaction ID state in the client and sent it with requests.
- Included the system instruction on every API request.
- Added a New chat button that clears visible messages and resets the conversation ID.

### Testing & Results
- **Before New Chat:**
  - Sent: "Mera naam Sana hai"
  - Asked: "Mera naam kya hai?"
  - Result: Assistant remembered the name Sana within the active conversation.
- **After New Chat:**
  - Clicked New chat (messages and conversation ID reset).
  - Asked: "Mera naam kya hai?"
  - Result: Assistant did not remember Sana from the previous conversation.

**Result:** Completed.

## Assignment 1.8 – Streaming, Buffer & Error Handling

### Objective
Stream replies incrementally, handle mid-stream errors without freezing the UI, keep the New chat button working, and remove any intentional test error before final submission.

### Changes Made
- Implemented streaming responses so text appears progressively in chunks.
- Retained the New chat button after the streaming page update.
- Tested failure recovery by temporarily throwing an error in `lib/chat.ts` after the first chunk, then removed the intentional error before final push.

### Testing & Results
- **Streaming:** Long responses appeared gradually in chunks rather than waiting for the full reply.
- **Error Handling & Recovery:** When the intentional error triggered after the first chunk, the UI displayed a clear error message, did not freeze, and allowed sending a new message afterward.
- **Why the Page Needs a Buffer:** Streamed data can arrive split across incomplete chunks, so a buffer holds partial text/lines until a complete unit can be parsed safely.
- **Final Cleanup:** Intentional error removed from `lib/chat.ts`.

**Result:** Completed.

## Assignment 1.9 – Ticket Route with New Fields & Zod Validation

### Objective
Create `app/api/ticket/route.ts` to extract structured support tickets with `category`, `urgent`, `summary`, `orderId`, plus `language` and `phone`, validate output with `safeParse`, and return `null` for missing values.

### Changes Made
- Added `app/api/ticket/route.ts` with `ticketSchema` using Zod.
- Added `language` (`"English" | "Urdu" | "Roman Urdu" | "other"`).
- Added `phone` (`string | null`, returning `null` when no phone number is given).
- Wrapped JSON parsing in `try/catch` and validated with `ticketSchema.safeParse(data)` before returning (HTTP 502 on invalid output).
- Enforced `null` for missing `orderId` and `phone` instead of fabricating values.

### Testing (6 Made-Up Messages)
1. **English (orderId + phone):** "My order KG-1001 is late, please call me at 0300-1234567 urgently."
   ```json
   {"category":"order","urgent":true,"summary":"Customer's order KG-1001 is delayed and requires an urgent call.","orderId":"KG-1001","language":"English","phone":"0300-1234567"}
   ```
   Status: Correct.
2. **English (no phone):** "I want to return my headphones from order KG-2045 because they are damaged."
   ```json
   {"category":"return","urgent":false,"summary":"Customer wants to return damaged headphones from order KG-2045.","orderId":"KG-2045","language":"English","phone":null}
   ```
   Status: Correct.
3. **Roman Urdu (no phone, no orderId):** "Aapke paas wireless mouse stock mein hai kya?"
   ```json
   {"category":"product","urgent":false,"summary":"Customer is asking whether a wireless mouse is in stock.","orderId":null,"language":"Roman Urdu","phone":null}
   ```
   Status: Correct.
4. **Roman Urdu (orderId + phone):** "Mera order KG-3099 abhi tak nahi aaya, jaldi 0321-9876543 par rabta karein."
   ```json
   {"category":"order","urgent":true,"summary":"Customer has not received order KG-3099 and asked for urgent contact.","orderId":"KG-3099","language":"Roman Urdu","phone":"0321-9876543"}
   ```
   Status: Correct.
5. **Urdu (no phone):** "میرا آرڈر KG-4120 ٹوٹا ہوا ملا ہے، واپسی کا طریقہ بتائیں۔"
   ```json
   {"category":"return","urgent":false,"summary":"Customer received damaged order KG-4120 and asked for return instructions.","orderId":"KG-4120","language":"Urdu","phone":null}
   ```
   Status: Correct.
6. **English / General (no phone, no orderId):** "What are your shop timings on Sunday?"
   ```json
   {"category":"other","urgent":false,"summary":"Customer asked about Sunday shop timings.","orderId":null,"language":"English","phone":null}
   ```
   Status: Correct.

### Model Mistakes / Observations
- Short or mixed Roman Urdu messages can occasionally be classified as `"other"` or `"English"` instead of `"Roman Urdu"` if enum options aren't stated clearly in the prompt.
- Damaged-item return messages can be marked `urgent: false` even when a user expects `urgent: true` for a broken delivery.
- Missing `orderId` and `phone` fields remained `null` without fabricated values.

**Result:** Completed.

## Assignment 1.11

### Summary
Implemented the multi-round tool loop in `lib/chat.ts` capped at `MAX_ROUNDS = 5`, added `get_product_price` with made-up products in `lib/tools.ts`, validated inputs for both `get_order_status` and `get_product_price` with Zod (`safeParse`), and returned short error messages (`"Unknown tool"`, `"Product not found"`, `"Invalid orderId"`, `"Invalid productName"`).

### Test Log (6 Messages from 1.10 + 1 Non-Existent Product)
1. Message: "What is the price of AeroBuds X1?"
   - Expected tool: `get_product_price`
   - Actual tool: `get_product_price` (`productName: "AeroBuds X1"`)
   - Tool result: `{"productName":"AeroBuds X1","price":6400,"currency":"PKR"}`
   - Assistant reply: Reports AeroBuds X1 costs 6,400 PKR.
2. Message: "How much does VoltCharge 65W cost?"
   - Expected tool: `get_product_price`
   - Actual tool: `get_product_price` (`productName: "VoltCharge 65W"`)
   - Tool result: `{"productName":"VoltCharge 65W","price":4900,"currency":"PKR"}`
   - Assistant reply: Reports VoltCharge 65W costs 4,900 PKR.
3. Message: "Please tell me the price of NovaGlide Mouse."
   - Expected tool: `get_product_price`
   - Actual tool: `get_product_price` (`productName: "NovaGlide Mouse"`)
   - Tool result: `{"productName":"NovaGlide Mouse","price":3200,"currency":"PKR"}`
   - Assistant reply: Reports NovaGlide Mouse costs 3,200 PKR.
4. Message: "Where is my order KG-1001?"
   - Expected tool: `get_order_status`
   - Actual tool: `get_order_status` (`orderId: "KG-1001"`)
   - Tool result: `{"status":"shipped","arrives":"Tuesday"}`
   - Assistant reply: States order KG-1001 is shipped and arrives Tuesday.
5. Message: "Is your shop open on Sunday?"
   - Expected tool: None
   - Actual tool: None
   - Tool result: N/A
   - Assistant reply: Answers general store-hours question without calling tools.
6. Message: "I want to return my damaged earbuds."
   - Expected tool: None
   - Actual tool: None
   - Tool result: N/A
   - Assistant reply: Addresses the return/damage request without calling `get_product_price` or `get_order_status`.
7. Non-existent product — Message: "What is the price of TitanFold Tablet?"
   - Expected tool: `get_product_price`
   - Actual tool: `get_product_price` (`productName: "TitanFold Tablet"`)
   - Tool result: `{"error":"Product not found"}`
   - Assistant reply: Honestly states TitanFold Tablet was not found and does not invent a price.

