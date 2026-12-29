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

## Assignment 1.11 – Tool Loop & Second Tool (`get_product_price`)

### Objective
Add the full tool-calling loop with a round limit (`MAX_ROUNDS = 5`), implement `get_product_price` with made-up products, validate inputs for both tools with Zod (`safeParse`), return a short error for unknown tools or missing products, and test all 6 messages from Assignment 1.10 plus a non-existent product.

### Changes Made
- Replaced `lib/chat.ts` with the tool-calling loop (`MAX_ROUNDS = 5`, handling `function_call`, `arguments_delta`, and `function_result`).
- Updated `lib/tools.ts` with:
  - `get_order_status` validated with Zod (`orderId` matching `/^KG-\d{4}$/`).
  - `get_product_price` validated with Zod (`productName` non-empty trimmed string).
  - Made-up products: `wireless mouse` (3,500 PKR), `mechanical keyboard` (12,500 PKR), and `noise cancelling headphones` (18,900 PKR).
  - Short error responses: `{ error: "Product not found" }` for missing products and `{ error: "Unknown tool" }` for any unrecognized tool name.

### Testing Results (6 Messages + Non-Existent Product)

1. **Message:** "What is the price of the wireless mouse?"
   - **Expected tool:** `get_product_price`
   - **Actual tool called:** `get_product_price` (`productName: "wireless mouse"`)
   - **Result:** Returned `3500 PKR`.

2. **Message:** "How much does the mechanical keyboard cost?"
   - **Expected tool:** `get_product_price`
   - **Actual tool called:** `get_product_price` (`productName: "mechanical keyboard"`)
   - **Result:** Returned `12500 PKR`.

3. **Message:** "Please tell me the price of the KG noise cancelling headphones."
   - **Expected tool:** `get_product_price`
   - **Actual tool called:** `get_product_price` (`productName: "noise cancelling headphones"`)
   - **Result:** Returned `18900 PKR`.

4. **Message:** "Where is my order KG-1001?"
   - **Expected tool:** `get_order_status`
   - **Actual tool called:** `get_order_status` (`orderId: "KG-1001"`)
   - **Result:** Returned status `shipped`, arrives `Tuesday`. `get_product_price` was not called.

5. **Message:** "Is your shop open on Sunday?"
   - **Expected tool:** None
   - **Actual tool called:** None
   - **Result:** Answered directly without calling any tool.

6. **Message:** "I want to return my damaged earbuds."
   - **Expected tool:** None
   - **Actual tool called:** None
   - **Result:** Handled as a return/damage request without calling `get_product_price` or `get_order_status`.

7. **Non-existent product message:** "What is the price of the gaming monitor?"
   - **Expected tool:** `get_product_price`
   - **Actual tool called:** `get_product_price` (`productName: "gaming monitor"`)
   - **Tool returned:** `{ error: "Product not found" }`
   - **Assistant reply:** Honestly stated that the gaming monitor was not found in the catalog and did not make up a price.

**Result:** Completed.

## Conclusion

Assignments 1.3 through 1.11 build a complete progression from UI stability and Gemini integration to conversation memory, resilient streaming, Zod-validated structured tickets, and multi-tool execution loops.
```
