# Installation and Configuration Guide

**Project:** SMART AI KITCHEN — WhatsApp AI Chatbot  
**Lead Developer and Technical Implementer:** Amaka Blessing Ejibendu  
**Original capstone:** TechCrush Group 12 | Prompt Engineering | Nigeria | 2026

## 1. Prerequisites

- Make.com account with sufficient operations and Data Store capacity.
- Twilio account with WhatsApp Sandbox or approved WhatsApp sender.
- Gemini API access and a supported model with available quota.
- Google account with permission to edit a dedicated test spreadsheet.
- Repository files: `whatsapp-chatbot-blueprint.json` and `chatbot-master-prompt.md`.

This guide reconstructs the exported configuration. The sanitized blueprint has not been import-tested; connector versions, quotas and interface labels may differ. Use a separate test scenario, not the live scenario.

## 2. Import and reconnect

1. Download the sanitized blueprint from this repository.
2. Create a new scenario in Make.com and use its Import Blueprint option.
3. Select the JSON file and save the scenario without activating it.
4. Recreate or reconnect all missing connections, webhook, Data Store and JSON data structure. Replace the spreadsheet placeholder with your own spreadsheet selection.
5. If import fails because a connector or resource reference is missing, recreate the affected module using [workflow architecture](workflow-architecture.md) and the mappings below. Do not publish the original private export.

## 3. Twilio and webhook

In module 1 create a custom webhook and copy its private URL. In Twilio's WhatsApp Sandbox settings (or approved sender configuration), set the incoming message webhook to that URL using POST. Join the sandbox from a test phone according to the instructions displayed by Twilio. Send a test message while Make is listening to determine the webhook structure. Required fields are `From`, `To`, `Body`, and `MessageSid`.

Module 6 returns HTTP 200 with body `<Response></Response>` and header `Content-Type: text/xml`. The exported header contains leading whitespace; normalize it when configuring a new instance. This acknowledgement is not a confirmation that the order has been saved.

Module 5 uses the Twilio Send SMS connector with WhatsApp-formatted sender and recipient addresses: From = `{{1.To}}`, To = `{{1.From}}`, Body = `{{17.result}}`. Reconnect your Twilio account and verify that the sender is authorized for WhatsApp.

## 4. Conversation Data Store

Create a Data Store and its data structure. Use text fields `customer's name.`, `phone_number`, `conversation_history`, `order_details`, `order_status`, `last_processed_message_sid`, and a date field `last_updated`. Connect modules 8, 7, 9 and 16 to the same store. Record key: `{{1.From}}`.

| Module | Configuration |
|---|---|
| 8 | Update record, upsert enabled; initializes sender record |
| 7 | Get record by sender address |
| 9 | Update record, upsert enabled; append conversation and timestamp |
| 16 | Update record, upsert disabled; save confirmation SID and timestamp |

Module 9 conversation history mapping:

```text
{{7.conversation_history}}

customer:{{1.Body}}

Assistant:{{17.result}}
```

The original export maps several unrelated fields to empty strings. Verify whether these overwrite existing values; for a hardened deployment, initialize only missing records and update only intended fields while preserving history and the SID. See [conversation memory](conversation-memory.md).

## 5. Gemini configuration

Create a private Gemini connection using your API key. Connect modules 17 and 18. The exported model is `gemini-3.5-flash-lite`; verify availability in your own account and choose a supported equivalent if needed. Copy the exact system instructions and runtime templates from [dual master prompts](chatbot-master-prompt.md). Module 17 returns customer-facing text. Module 18 returns raw JSON. Preserve the approved menu, explicit confirmation rules and Africa/Lagos time context. Configure the scenario time zone appropriately and verify relative dates.

## 6. JSON parser

Module 11 parses `{{18.result}}`. Create its data structure using the following illustrative schema sample (not a captured live output):

```json
{
  "customer_name": "Demo Customer",
  "phone_number": "whatsapp:TEST_NUMBER",
  "items": [{"meal":"Jollof rice","quantity":2,"unit_price":1650,"subtotal":3300}],
  "food_subtotal":3300,
  "order_method":"Pickup",
  "delivery_address":"",
  "requested_date":"2026-12-22",
  "requested_time":"12:00",
  "special_instructions":"None",
  "customer_confirmation":true,
  "order_complete":true,
  "new_confirmation_event":true,
  "ready_to_record":true,
  "order_status":"Confirmed",
  "payment_status":"Unpaid",
  "missing_fields":[]
}
```

Ensure the four flags are Boolean, amounts numeric, quantities integers, and items an array of collections. Define `missing_fields` as an array of text explicitly if the empty sample does not infer its type. Reject malformed JSON; consider native structured output and independent schema validation as improvements.

## 7. Google Sheets

Create a private spreadsheet with worksheet `Orders`. Add the following descriptive headers in A1:Q1 in this order. Reconnect module 14 (Add a Row) and select the spreadsheet and worksheet.

| Column | Header | Mapping |
|---|---|---|
| A | Order ID | `{{1.MessageSid}}` |
| B | Recorded At | `{{now}}` |
| C | Customer Name | `{{11.customer_name}}` |
| D | Phone Number | `{{1.From}}` |
| E | Meals | `{{11.items[].meal}}` |
| F | Quantities | `{{11.items[].quantity}}` |
| G | Unit Prices | `{{11.items[].unit_price}}` |
| H | Food Subtotal | `{{11.food_subtotal}}` |
| I | Order Method | `{{11.order_method}}` |
| J | Delivery Address | `{{11.delivery_address}}` |
| K | Requested Date | `{{11.requested_date}}` |
| L | Requested Time | `{{11.requested_time}}` |
| M | Special Instructions | `{{11.special_instructions}}` |
| N | Customer Confirmation | `{{11.customer_confirmation}}` |
| O | Order Status | `{{11.order_status}}` |
| P | Payment Status | `{{11.payment_status}}` |
| Q | Last Updated | `{{now}}` |

The export uses USER_ENTERED mode. For safer handling of untrusted text consider RAW mode or sanitizing formula-like values. Verify multi-item serialization; explicit joining or a separate line-items sheet may be needed. See [order management](order-management.md).

## 8. Router and filter

Module 12 has two routes: module 5 sends the customer response; modules 14 and 16 record an eligible order and then store its SID. Apply the filter **Valid Confirmed Orders Only** to the order route. All conditions are AND:

- `{{11.ready_to_record}}` equals Boolean true.
- `{{11.order_complete}}` equals Boolean true.
- `{{11.customer_confirmation}}` equals Boolean true.
- `{{11.new_confirmation_event}}` equals Boolean true.
- `{{7.last_processed_message_sid}}` does not equal `{{1.MessageSid}}`.

Module 16 saves `{{1.MessageSid}}` to `last_processed_message_sid` and `{{now}}` to `last_updated`. See [duplicate protection](duplicate-order-protection.md). This is not an atomic idempotency guarantee. Concurrent execution, older replayed messages and partial failures require additional safeguards.

## 9. Test before activation

Use synthetic customer details and a separate spreadsheet. Run the scenario in listening mode and send an enquiry, then an incomplete order, then supply missing details and explicitly confirm. Inspect module outputs and verify the exact expected subtotal, one order row and stored SID. Send a repeated confirmation and check that no additional row appears. Test multiple customers, multiple items, delivery address requirements, invalid quantities, malformed JSON and failure recovery. Only mark tests passed after observing results. Enable instant processing after successful checks; verify webhook and account quotas. The original export disables sequential processing; do not assume this prevents races.

## 10. Security and operational limitations

- Never commit API keys, authentication tokens, private webhook URLs, real customer details or unsanitized exports. Rotate exposed credentials.
- Restrict spreadsheet and Data Store access; redact screenshots and define retention for conversation history.
- Verify Twilio webhook signatures using a trusted validation layer before production use; the export does not establish signature verification.
- Independently validate prices and totals against the approved menu. Do not treat AI confirmation as payment or dispatch verification.
- Add durable unique-order constraints, retry handling and failure alerts before production deployment.
- No payment gateway or live rider tracking is configured in this blueprint.

## 11. References and related files

- [Make documentation](https://help.make.com/)
- [Twilio WhatsApp documentation](https://www.twilio.com/docs/whatsapp)
- [Gemini API documentation](https://ai.google.dev/gemini-api/docs)
- [Google Sheets documentation](https://support.google.com/docs/)
- [Project overview](README.md)

Configuration instructions are based on the original blueprint; external platform interface steps are general guidance, not freshly verified. No live installation or changes to the original automation were performed for this document.
