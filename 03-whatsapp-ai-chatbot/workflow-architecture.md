# WhatsApp AI Chatbot — System Architecture

**Lead Developer and Technical Implementer:** Amaka Blessing Ejibendu  
**Professional Focus:** Prompt Engineering, Generative AI and AI Automation  
**Parent Project:** SMART AI KITCHEN — Mama's Kitchen  
**Original Capstone Team:** Group 12, TechCrush Prompt Engineering, 2026

## Overview

This event-driven Make.com workflow connects Twilio WhatsApp messaging, persistent customer records, two Gemini AI engines and Google Sheets. The architecture below reflects the original exported blueprint, not a proposed redesign. Twelve modules are configured across a shared processing path and two router branches.

## Architecture diagram

```mermaid
flowchart TD
    U[Customer on WhatsApp] --> W[1 Custom Webhook]
    W --> A[6 Webhook Response HTTP 200]
    A --> I[8 Data Store Update Record]
    I --> R[7 Data Store Get Record]
    R --> G[17 Gemini Customer Service Assistant]
    G --> M[9 Update Conversation History]
    M --> E[18 Gemini Order Extraction and Validation]
    E --> J[11 Parse JSON]
    J --> B[12 Router]
    B --> T[5 Twilio Send SMS]
    T --> V[WhatsApp Customer Reply]
    B --> F{Valid Confirmed Orders Only}
    F -->|All five conditions pass| S[14 Google Sheets Add Row]
    S --> D[16 Save Processed Message SID]
    F -->|Any condition fails| N[Skip order recording]
```

The filter is a route condition, not an additional Make.com module. The two branches are logical routes, not a guarantee of parallel execution.

## Module inventory

| ID | Blueprint module | Responsibility |
|---|---|---|
| 1 | gateway:CustomWebHook | Receive Twilio inbound message fields |
| 6 | gateway:WebhookRespond | Return HTTP 200 with empty TwiML response |
| 8 | datastore:UpdateRecord | Upsert customer record using sender address |
| 7 | datastore:GetRecord | Retrieve customer memory |
| 17 | gemini-ai:createACompletionGeminiPro | Generate natural-language customer response |
| 9 | datastore:UpdateRecord | Append customer message and AI reply to history |
| 18 | gemini-ai:createACompletionGeminiPro | Extract and validate structured order data |
| 11 | json:ParseJSON | Parse backend AI result using configured data structure |
| 12 | builtin:BasicRouter | Route customer reply and eligible order recording |
| 5 | twilio:SendSMS | Send module 17 result to inbound WhatsApp sender |
| 14 | google-sheets:addRow | Append eligible order to Orders worksheet |
| 16 | datastore:UpdateRecord | Save latest processed confirmation Message SID |

## Data flow and interfaces

- Inbound webhook provides `Body`, `From`, `MessageSid` and other Twilio fields.
- Data Store record key is `{{1.From}}`. Module 7 provides previous conversation history and last processed SID.
- Both Gemini modules are configured with `gemini-3.5-flash-lite`. Module 17 receives time, Africa/Lagos timezone, prior history and latest message. Module 18 additionally receives the latest AI reply and sender address.
- Module 9 maps conversation history to `{{7.conversation_history}}` followed by the latest customer message and `{{17.result}}`.
- Module 11 parses `{{18.result}}`; module 5 sends `{{17.result}}` to `{{1.From}}`.
- The recording route appends an order row before module 16 saves `{{1.MessageSid}}`.

## Conditional recording

The filter **Valid Confirmed Orders Only** requires all five conditions:

| Expression | Operator | Expected value |
|---|---|---|
| `{{11.ready_to_record}}` | Boolean equal | true |
| `{{11.order_complete}}` | Boolean equal | true |
| `{{11.customer_confirmation}}` | Boolean equal | true |
| `{{11.new_confirmation_event}}` | Boolean equal | true |
| `{{7.last_processed_message_sid}}` | Text not equal | `{{1.MessageSid}}` |

## Design rationale

The dual AI design separates customer communication from machine-readable extraction. Persistent memory is intended to support multi-turn orders. Early webhook acknowledgement separates receipt from later processing; it does not prove successful order recording. The router allows ordinary customer replies without requiring every message to become an order.

## Security and reliability boundaries

The public blueprint uses sanitized resource configuration; private connections and data structures must be configured separately. Customer messages are untrusted data. Prompt rules constrain menu prices, confirmation and payment claims, but are not deterministic enforcement. The export has sequential processing disabled. Empty Data Store mappings may overwrite history or SID values; verify actual behavior. JSON parsing precedes the router, so extraction or parsing failure may prevent the customer reply. Sheet append and SID update are separate operations, leaving a potential retry window. No independent arithmetic validation, payment verification or live dispatch tracking is demonstrated by this blueprint. Webhook authentication and privacy/retention controls require separate verification.

## Verification status

Static module sequence, route structure and filter expressions were checked against the original JSON. Live execution, import of the sanitized blueprint, concurrency, failure recovery and duplicate-free recording were not tested in this documentation step. Recommended improvements are not represented as implemented features.

## Related documentation

- [Sanitized blueprint](whatsapp-chatbot-blueprint.json)
- [Dual AI master prompts](chatbot-master-prompt.md)
- [Conversation memory](conversation-memory.md)
- [Order management](order-management.md)
- [Duplicate order protection](duplicate-order-protection.md)

## Attribution

Amaka Blessing Ejibendu — Team Lead and Primary Technical Contributor, as reported by the developer. Original capstone context: Group 12. This document preserves the exported implementation and distinguishes design intent from verified runtime behavior.
