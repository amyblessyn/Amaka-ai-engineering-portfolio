## WhatsApp AI Order Assistant

Customer service, order accuracy & delivery coordination | Target users: Customers, order desk and dispatch staff

### Solution and application process

The conversational assistant gathers meal, quantity, fulfilment choice and delivery details, then returns a summary for confirmation. Make routes validated data to an order record and staff handover. A unique order or message ID is used to prevent duplicate processing; dispatch updates require verified status.

### Workflow

WhatsApp → Make → AI extraction → validation → Sheets → staff/dispatch

### Representative engineered prompt

Act as SMART AI KITCHEN’s WhatsApp order agent. Use only approved menus, prices, opening hours and delivery policies. Identify customer intent and capture meals, quantities, name, fulfilment method, address and requested time. Ask concise questions for missing details, calculate accurate totals and request order confirmation. Return JSON containing intent, order ID, items, missing_fields, status and reply. Use inbound message IDs for duplicate checks. Never confirm payment, stock, dispatch or ETA without verified records. Escalate exceptions to staff.

### Illustrative demonstration input

Customer: “Two jollof and chicken for delivery.” Address and payment status are absent.

### Expected output / reference result

Reply: “Please share your delivery address and preferred delivery time.” Record: meal=jollof and chicken; quantity=2; fulfilment=delivery; status=awaiting details; payment=unverified. No confirmed dispatch.

### Implementation status and controls

Twilio/Make/WhatsApp workflow built; scheduling resolved and automatic order recording reported. Slide 8 shows a pickup order for five fried rice portions at ₦2,000 each (₦10,000 subtotal), requested for 9 December 2026 at 13:00. A separate chat shows four jollof portions at ₦1,650 each (₦6,600), pickup at noon, and customer confirmation. These are separate examples; duplicate protection and matching end-to-end records remain to be tested.

Use a deterministic idempotency key and check existing record before writing. Verify delivery zones, rider capacity and payment independently; do not promise an ETA from AI alone.