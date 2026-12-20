# Conversation Memory and Data Store

**Lead Developer and Technical Implementer:** Amaka Blessing Ejibendu  
**Project:** SMART AI KITCHEN — Mama's Kitchen WhatsApp AI Chatbot  
**Original Capstone Team:** Group 12 | TechCrush Prompt Engineering, 2026

## 1. Overview

The Make.com Data Store `Mama Kitchen Conversation Memory` is designed to maintain customer-specific context across WhatsApp interactions. The record key is the incoming sender address (`{{1.From}}`). Both Gemini engines receive the previously retrieved conversation history.

## 2. Data structure

| Field (original spelling) | Type | Intended purpose |
|---|---|---|
| `customer's name.` | Text | Customer name |
| `phone_number` | Text | WhatsApp sender address |
| `conversation_history` | Text | Previous messages and assistant replies |
| `order_details` | Text | Order details |
| `order_status` | Text | Order stage |
| `last_updated` | Date | Interaction timestamp |
| `last_processed_message_sid` | Text | Last recorded confirmation message identifier |

The presence of a field does not establish that it is populated by the workflow.

## 3. Workflow

```mermaid
flowchart TD
 A[1 - Incoming webhook] --> B[6 - HTTP acknowledgement]
 B --> C[8 - Update record with upsert]
 C --> D[7 - Retrieve record]
 D --> E[17 - Gemini customer service]
 E --> F[9 - Update conversation history]
 F --> G[18 - Gemini order extraction]
 G --> H[11 - Parse JSON]
 H --> I[12 - Router]
 I --> J[5 - Twilio response]
 I -->|Eligible order| K[14 - Google Sheets add row]
 K --> L[16 - Save message identifier]
```

## 4. Actual field mappings

Module 8 uses `{{1.From}}` as its key, enables upsert and maps the sender address to `phone_number`. Other data fields are mapped to empty strings. Module 7 retrieves the same key with wrapped output disabled.

Module 17 receives `{{now}}`, Africa/Lagos, `{{7.conversation_history}}` and `{{1.Body}}` as context.

Module 9 enables upsert and maps `last_updated` to `{{now}}`, `phone_number` to `{{1.From}}`, and conversation history to the following exact template:

```text
{{7.conversation_history}}

customer:{{1.Body}}

Assistant:{{17.result}}
```

Module 18 receives the retrieved history, current message, latest assistant response, sender address and current date/time. Its prompt instructs it to preserve current order details and reset order-specific information when a new order starts.

Module 16 updates the existing sender record after the Google Sheets branch, mapping `last_processed_message_sid` to `{{1.MessageSid}}` and `last_updated` to `{{now}}`. Upsert is disabled. Other fields are mapped to empty strings.

## 5. Limitations and recommended improvements

- Modules 8, 9 and 16 contain explicit empty-string mappings. Depending on Make.com's runtime update behavior, these may clear previously stored history or message identifiers. Verify this with an existing record; omit unrelated fields or explicitly preserve their values when updating.
- Customer name, order details and order status are defined in the store but are not populated with extracted values by these mappings. Order state is primarily inferred from conversation history.
- History is appended without a configured size or retention limit in these mappings. Introduce bounded history, retention and deletion policies.
- Sender addresses and conversations may contain personal data. Restrict access and redact test evidence before publication.
- A single last-message identifier is not a complete idempotency guarantee. Test replay and concurrent requests; consider a unique message-ID ledger and atomic recording controls.

These are recommendations, not changes made to the original scenario.

## 6. Verification plan

| Test | Expected result | Status |
|---|---|---|
| New sender | Record created and message handled | Pending documented retest |
| Same sender, multiple turns | Prior details retained | Previously reported working; retest pending |
| Two distinct senders | Histories remain isolated | Pending |
| Existing record through module 8 | Prior history and SID preserved | Pending |
| Eligible confirmation through module 16 | SID saved without clearing history | Pending |
| Replay same confirmation | No additional order row | Pending |
| New order after confirmation | Old order details not carried forward | Pending |

## 7. Source and attribution

Based on the original exported Make.com scenario and its module mappings. Static configuration review does not establish live runtime behavior. No private resource identifiers or customer records are included here.

Related: [Sanitized blueprint](whatsapp-chatbot-blueprint.json) · [Dual AI master prompts](chatbot-master-prompt.md) · [Project README](README.md)

**Amaka Blessing Ejibendu — Prompt Engineering, Generative AI and AI Automation**
