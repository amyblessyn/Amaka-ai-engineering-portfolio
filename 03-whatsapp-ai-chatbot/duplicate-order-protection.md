# Duplicate Order Protection — WhatsApp AI Chatbot

**Lead Developer and Technical Implementer:** Amaka Blessing Ejibendu  
**Professional Focus:** Prompt Engineering, Generative AI and AI Automation  
**Parent Project:** SMART AI KITCHEN — Mama's Kitchen  
**Original Capstone Context:** TechCrush, Group 12

## 1. Purpose

Prevent unnecessary Google Sheets order entries arising from repeated confirmations, incomplete orders and retransmitted WhatsApp messages. This document describes the exported implementation, not a guarantee of exactly-once processing.

## 2. Two-layer design

Module 18 (Gemini) extracts structured order information and determines whether the latest customer message represents a new confirmation of a complete order. Its prompt explicitly rejects repeated confirmation of an unchanged order, unrelated messages and modifications requiring fresh confirmation. Module 11 parses the resulting JSON. The recording branch of router 12 applies a separate workflow filter before module 14 adds a Google Sheets row.

## 3. Actual filter configuration

Filter name: **Valid Confirmed Orders Only**. All five conditions are combined with AND.

| Left operand | Operator | Right operand |
|---|---|---|
| `{{11.ready_to_record}}` | `boolean:equal` | `{{true}}` |
| `{{11.order_complete}}` | `boolean:equal` | `{{true}}` |
| `{{11.customer_confirmation}}` | `boolean:equal` | `{{true}}` |
| `{{11.new_confirmation_event}}` | `boolean:equal` | `{{true}}` |
| `{{7.last_processed_message_sid}}` | `text:notequal` | `{{1.MessageSid}}` |

Module 7 retrieves the record using `{{1.From}}` as the key. Module 16 runs after the Sheets insertion, updates the same key and maps `last_processed_message_sid` to `{{1.MessageSid}}` and `last_updated` to `{{now}}`. Its upsert setting is false. The separate Twilio response branch is not subject to this recording filter.

## 4. Intended workflow

```mermaid
flowchart TD
    A[Incoming WhatsApp message] --> B[Retrieve conversation record]
    B --> C[Gemini order extraction and JSON parsing]
    C --> D{All four Boolean checks true?}
    D -->|No| E[Skip recording]
    D -->|Yes| F{Incoming SID differs from stored SID?}
    F -->|No| E
    F -->|Yes| G[Add Google Sheets row]
    G --> H[Save processed Message SID]
```

## 5. Illustrative scenarios

The following are expected outcomes, not observed test results. SIDs are fictional labels.

| Scenario | Expected recording decision |
|---|---|
| Complete order explicitly confirmed, new SID | Allow one row |
| Same SID as stored confirmation | Block |
| Repeated confirmation with a different SID | Block if AI correctly identifies it as repeated |
| Missing delivery address for delivery | Block |
| Order modified without fresh confirmation | Block |
| New complete order with fresh confirmation | Allow |

## 6. Limitations identified in the original export

- Modules 8 and 9 explicitly map `last_processed_message_sid` to an empty string. Module 8 runs before module 7 retrieves the record. These mappings may clear the stored identifier, depending on Make runtime behavior; test this directly.
- Modules 8 and 16 also map conversation history to an empty string. This may undermine the AI's ability to recognize repeated confirmations.
- Scenario metadata sets `sequential` to false. Concurrent deliveries may both pass the filter before either stores the SID.
- The last-SID comparison does not maintain a durable ledger of all processed message IDs; older replayed messages may bypass it.
- Sheets insertion and SID storage are separate operations. A successful insertion followed by a failed Data Store update can cause duplicate insertion on retry.
- AI-generated Boolean flags are not independent proof of order validity. The current filter does not independently recompute prices or validate every field.

## 7. Recommended improvements (not implemented)

Preserve existing fields during record initialization and updates. Maintain a durable idempotency ledger keyed by inbound Message SID, using an atomic unique-key claim where supported. Track pending and completed processing states and reconcile failures before retrying. Use a separate stable order identifier for business-level duplicate confirmations. Add deterministic validation of required fields, quantities and approved prices. Review sequential processing compatibility with the webhook response module before changing scenario settings. Restrict access to customer records and define retention limits.

## 8. Verification plan

Run in a test scenario and test worksheet with fictional customer data. Record baseline row counts, incoming SID, filter outcomes and final row counts; mask identifiers in public screenshots.

| Test | Expected result | Status |
|---|---|---|
| First valid confirmation | Exactly one new row | Pending |
| Replay identical webhook payload | No additional row | Pending |
| Repeat confirmation with new SID | No additional row | Pending |
| Incomplete order | No row | Pending |
| Modify and reconfirm | Only eligible updated order recorded according to business policy | Pending |
| New independent order | One additional row | Pending |
| Concurrent replay | At most one row | Pending |
| Replay older SID after newer order | No duplicate row | Pending |
| Failure after Sheets insertion | Reconcile without duplicate insertion | Pending |
| Memory and SID persistence across turns | Existing values retained as intended | Pending |

## 9. Evidence and attribution

Source: original Mama's Kitchen AI WhatsApp Chatbot Make.com blueprint, modules 1, 7, 8, 9, 11, 12, 14, 16 and 18, plus scenario metadata. See [sanitized blueprint](whatsapp-chatbot-blueprint.json), [master prompts](chatbot-master-prompt.md), [conversation memory](conversation-memory.md) and [order management](order-management.md).

This documentation credits Amaka Blessing Ejibendu as lead developer and primary technical contributor, retaining Group 12 as the original capstone context. Static configuration review only; no fresh live execution or changes to the working scenario were performed.
