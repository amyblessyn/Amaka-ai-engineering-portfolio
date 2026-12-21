# Google Sheets Order Management

**Lead Developer and Technical Implementer:** Amaka Blessing Ejibendu  
**Parent Project:** SMART AI KITCHEN — Mama's Kitchen  
**Original Capstone Team:** Group 12 | TechCrush Prompt Engineering Capstone, 2026

## 1. Overview

This workflow converts WhatsApp conversations into structured restaurant order records. This document describes the original exported Make.com blueprint, not a newly implemented workflow. The Google Sheets destination is the `Orders` worksheet; private resource identifiers are omitted.

## 2. Workflow architecture

```mermaid
flowchart TD
    A[Gemini order extraction - Module 18] --> B[Parse JSON - Module 11]
    B --> C[Router - Module 12]
    C --> D[Twilio customer reply - Module 5]
    C --> E{Valid Confirmed Orders Only}
    E -->|All five conditions pass| F[Google Sheets Add Row - Module 14]
    E -->|Otherwise| G[No order row inserted]
    F --> H[Save Message SID - Module 16]
```

## 3. Actual column mappings

The labels below describe the mappings, rather than independently verified spreadsheet header text.

| Column | Description | Make.com mapping |
|---|---|---|
| A | Order identifier | `{{1.MessageSid}}` |
| B | Recording timestamp | `{{now}}` |
| C | Customer name | `{{11.customer_name}}` |
| D | WhatsApp sender | `{{1.From}}` |
| E | Meals | `{{11.items[].meal}}` |
| F | Quantities | `{{11.items[].quantity}}` |
| G | Unit prices | `{{11.items[].unit_price}}` |
| H | Food subtotal | `{{11.food_subtotal}}` |
| I | Order method | `{{11.order_method}}` |
| J | Delivery address | `{{11.delivery_address}}` |
| K | Requested date | `{{11.requested_date}}` |
| L | Requested time | `{{11.requested_time}}` |
| M | Special instructions | `{{11.special_instructions}}` |
| N | Customer confirmation | `{{11.customer_confirmation}}` |
| O | Order status | `{{11.order_status}}` |
| P | Payment status | `{{11.payment_status}}` |
| Q | Last updated | `{{now}}` |

## 4. Recording eligibility

The filter `Valid Confirmed Orders Only` requires all five conditions:

- `{{11.ready_to_record}}` equals Boolean true.
- `{{11.order_complete}}` equals Boolean true.
- `{{11.customer_confirmation}}` equals Boolean true.
- `{{11.new_confirmation_event}}` equals Boolean true.
- `{{7.last_processed_message_sid}}` does not equal `{{1.MessageSid}}`.

Module 14 uses Add Row, `INSERT_ROWS`, `USER_ENTERED`, headers enabled, and positional column mappings. Module 16 then updates the existing sender-keyed Data Store record with the incoming Message SID and current timestamp. This is a configured duplicate-prevention mechanism, not a guarantee of exactly-once processing.

## 5. Illustrative order (simulated, not an execution log)

| Field | Example |
|---|---|
| Customer | Demo Customer |
| Meal | Jollof rice |
| Quantity | 2 |
| Unit price | NGN 1,650 |
| Food subtotal | NGN 3,300 |
| Method | Pickup |
| Requested date and time | Future date, 14:00 |
| Instructions | None |
| Confirmation | True |
| Order status | Confirmed |
| Payment status | Unpaid |

The example illustrates the approved menu arithmetic. No delivery fee is included and no payment or fulfilment is verified.

## 6. Limitations and recommended improvements

- The AI calculates prices and eligibility; independently validate arithmetic, dates, quantities and required fields before writing rows.
- Test how array mappings for meals, quantities and prices serialize for multi-item orders. Consider a separate order-items table.
- `USER_ENTERED` may interpret untrusted text as spreadsheet formulas or coerce dates and identifiers. Consider RAW input and explicit safe formatting.
- Empty Data Store field mappings may overwrite conversation history or the last processed SID; verify runtime behavior.
- A last-SID comparison alone cannot guarantee idempotency across concurrent runs, retries or older replayed messages. Use a durable unique-message ledger and atomic deduplication where possible.
- A successful sheet write followed by a failed memory update can leave duplicate-recording risk. Add reconciliation and error handling.
- The Twilio reply is separate from the sheet write; it is not evidence of successful recording.
- Protect customer names, phone numbers and delivery addresses. Restrict sheet access, define retention and redact screenshots and sample records.
- Payment verification, dispatch and live rider tracking are not implemented by this workflow.

## 7. Verification plan

| Test | Expected result | Status |
|---|---|---|
| Complete confirmed pickup | One row with correct fields | Pending fresh verification |
| Complete confirmed delivery | Address and requested schedule recorded | Pending |
| Missing delivery address | No row | Pending |
| Unconfirmed order | No row | Pending |
| Repeated confirmation or same SID | No duplicate row | Pending |
| Multiple meals | Correct item alignment and subtotal | Pending |
| Spreadsheet write failure | No false success claim; recover safely | Pending |
| Formula-like customer text | Stored safely as text | Pending |

The developer previously reported successful order recording. This document is based on static blueprint inspection; no live Make.com or Google Sheets execution was performed during this review.

## 8. Related documentation

- [Automation blueprint](whatsapp-chatbot-blueprint.json)
- [Dual AI master prompts](chatbot-master-prompt.md)
- [Conversation memory](conversation-memory.md)
- [Project README](README.md)

---
**Designed, implemented and documented by Amaka Blessing Ejibendu** — primary technical contributor, as described by the developer.
