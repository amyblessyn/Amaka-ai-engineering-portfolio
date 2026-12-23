# Delivery Order Conversation Sample

## SMART AI KITCHEN — WhatsApp AI Chatbot

**Developer:** Amaka Blessing Ejibendu  
**Project Role:** Team Lead and Primary Technical Contributor  
**Test Date:** 23 December 2026  
**Business:** Mama's Kitchen & Catering Services  
**AI Model:** Gemini 3.5 Flash Lite  
**Communication Channel:** WhatsApp  
**Automation Platform:** Make.com  

---

## 1. Test Objective

This practical test evaluates the chatbot's ability to manage a customer delivery order from initial meal selection to explicit customer confirmation and automated spreadsheet recording.

The objectives include:

- Maintaining conversation history.
- Collecting mandatory delivery information.
- Calculating accurate food subtotals.
- Interpreting relative dates and requested times.
- Presenting a complete order summary.
- Obtaining explicit customer confirmation.
- Extracting structured order information.
- Recording eligible orders in Google Sheets.

The following conversation summaries are reconstructed from practical testing and are not presented as verbatim execution logs.

---

## 2. Initial Customer Order

The customer selected the following meals across multiple WhatsApp messages:

| Meal | Quantity | Unit Price (NGN) | Subtotal (NGN) |
|---|---:|---:|---:|
| Jollof rice | 2 | 1650 | 3300 |
| Grilled chicken | 1 | 3000 | 3000 |
| **Total** | **3** | | **6300** |

**Total food subtotal: NGN 6,300.**

The chatbot retained previously selected meals and quantities using conversation history.

The order remained incomplete until the required fulfilment information was supplied.

---

## 3. Delivery Information Collection

### Customer Intent

The customer requested delivery for the following day at 1:00 PM.

### AI Response Summary

The chatbot recognized the delivery request and requested the outstanding information necessary to complete the order.

The customer subsequently supplied:

| Required Field | Demonstration Value |
|---|---|
| Customer name | Amaka Blessing Ejibendu |
| Order method | Delivery |
| Delivery address | 15 Demo Crescent, GRA Phase 2, Port Harcourt |
| Requested date | 24 December 2026 |
| Requested time | 1:00 PM |
| Special instructions | None |

The address is used as an illustrative demonstration value.

### Implementation Evidence

![Delivery Information Collection](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/06-whatsapp-delivery-order-details.png)

---

## 4. Date and Time Interpretation

The chatbot received the current date and time together with the Africa/Lagos time zone.

The backend AI converted the customer's relative date and time expressions into standardized values.

| Customer Expression | Structured Output |
|---|---|
| Tomorrow | 2026-12-24 |
| 1:00 PM | 13:00 |
| Time zone | Africa/Lagos |

This demonstrates contextual date and time interpretation in the selected test scenario.

Actual delivery availability was not independently verified.

---

## 5. Order Summary and Confirmation

After collecting the required information, the chatbot presented an order summary for customer review.

### Reconstructed Order Summary

**Customer:** Amaka Blessing Ejibendu

**Order Details:**

- 2 portions of Jollof rice at NGN 1,650 each.
- 1 portion of grilled chicken at NGN 3,000.

**Food subtotal:** NGN 6,300.

**Order method:** Delivery.

**Delivery address:** 15 Demo Crescent, GRA Phase 2, Port Harcourt.

**Requested delivery date:** 24 December 2026.

**Requested delivery time:** 1:00 PM.

**Special instructions:** None.

The chatbot requested explicit customer confirmation before proceeding.

### Customer Confirmation

> Yes, everything is correct. I confirm my order.

### AI Response Summary

The chatbot acknowledged the customer's confirmation and retained the relevant order details.

### Implementation Evidence

![Customer Order Confirmation](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/07-whatsapp-order-confirmation.png)

---

## 6. Backend Order Validation

The second Gemini AI assistant analysed the conversation and extracted structured order information.

The workflow was designed to evaluate the following recording conditions:

| Validation Condition | Required Value |
|---|---|
| Order completeness | True |
| Customer confirmation | True |
| New confirmation event | True |
| Ready to record | True |
| Message SID comparison | Different from last recorded confirmation |

The conditional router permits order recording when the configured filter conditions are satisfied.

The confirmed delivery order successfully entered the Google Sheets recording branch.

---

## 7. Automatic Google Sheets Recording

The automation created a new order record in Google Sheets.

The following fields were successfully observed:

| Recorded Field | Observed Value |
|---|---|
| Food subtotal | 6300 |
| Order method | Delivery |
| Requested date | 2026-12-24 |
| Requested time | 13:00 |
| Customer confirmation | TRUE |
| Order status | Confirmed |
| Payment status | Unpaid |

### Implementation Evidence

![Google Sheets Order Record](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/08-google-sheets-order-record.png)

### Confirmed Order Workflow Execution

![Confirmed Order Workflow Execution](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/09-confirmed-order-workflow-execution.png)

---

## 8. Technical Defect Identified

Although the initial order was successfully recorded, the spreadsheet contained only the first meal, its quantity and its unit price.

The total food subtotal remained correct.

### Initial Spreadsheet Output

| Field | Recorded Value |
|---|---|
| Meal | Jollof rice |
| Quantity | 2 |
| Unit price | 1650 |
| Food subtotal | 6300 |

The grilled chicken was missing from the individual meal fields.

This revealed a multiple-item array mapping defect in the Google Sheets integration.

---

## 9. Root Cause Analysis

Inspection of the JSON Parser output confirmed that the backend AI had correctly extracted both meals.

| Meal | Quantity | Unit Price | Subtotal |
|---|---:|---:|---:|
| Jollof rice | 2 | 1650 | 3300 |
| Grilled chicken | 1 | 3000 | 3000 |

The structured JSON contained the complete order information.

The defect was isolated to the Google Sheets field mapping, rather than the AI extraction or subtotal calculation.

### Implementation Evidence

![JSON Multiple Items Validation](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/10-json-multiple-items-validation.png)

---

## 10. Technical Resolution

The Google Sheets mapping was corrected using Make.com's map() and join() functions.

### Meal Mapping

    {{join(map(11.items; "meal"); ", ")}}

### Quantity Mapping

    {{join(map(11.items; "quantity"); ", ")}}

### Unit Price Mapping

    {{join(map(11.items; "unit_price"); ", ")}}

These expressions combine the values from all selected meal items into their corresponding spreadsheet cells.

### Implementation Evidence

![Corrected Google Sheets Mapping](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/11-corrected-google-sheets-mapping.png)

A subsequent multiple-meal pickup order worth NGN 12,000 successfully validated the correction.

The original delivery record remains historical evidence of the initial defect. The correction was verified through a new order rather than by silently modifying the original test record.

---

## 11. Functional Evaluation

| Evaluation Criteria | Result |
|---|---|
| Multiple-meal selection | Passed |
| Conversation memory | Passed |
| Food subtotal calculation | Passed |
| Delivery address collection | Passed |
| Relative date interpretation | Passed |
| Time format conversion | Passed |
| Special instructions collection | Passed |
| Order summary generation | Passed |
| Explicit customer confirmation | Passed |
| Structured JSON extraction | Passed |
| Automatic spreadsheet recording | Passed |
| Initial multiple-item spreadsheet mapping | Failed |
| Multiple-item mapping correction | Passed on subsequent retest |
| Payment status protection | Passed |

The results represent selected practical demonstration tests rather than comprehensive production certification.

---

## 12. Business Benefits

The demonstrated workflow can support:

- Faster customer order collection.
- Reduced manual data entry.
- Improved delivery information accuracy.
- More consistent customer communication.
- Better organization of confirmed orders.
- Reduced risk of recording incomplete orders.
- Improved coordination between customer service and restaurant operations.

These are anticipated business benefits and have not been measured in a live commercial deployment.

---

## 13. Limitations and Future Improvements

The current implementation collects delivery information but does not provide complete delivery logistics management.

Additional integrations are required for:

- Real-time delivery availability.
- Verified delivery fee calculation.
- Automated rider assignment.
- Route optimization.
- Live delivery tracking.
- Estimated arrival time verification.
- Payment gateway integration.
- Independent financial validation.
- Concurrent order processing safeguards.

The current spreadsheet design stores multiple meal values as comma-separated text within a single order row.

A dedicated order-items table may provide improved reporting and inventory integration in a future version.

---

## 14. Individual Technical Contributions

This practical implementation demonstrates the contributions of Amaka Blessing Ejibendu in:

- Multi-turn conversational AI.
- Delivery order prompt engineering.
- Contextual date and time processing.
- Structured JSON extraction.
- Conditional workflow routing.
- Google Sheets integration.
- Array mapping troubleshooting.
- Root cause analysis.
- Workflow debugging.
- Functional retesting.
- Technical documentation.

---

**Designed, implemented, tested and documented by Amaka Blessing Ejibendu.**

[View Implementation Screenshots](../screenshots/README.md)

[Return to Sample Outputs](README.md)

[Return to WhatsApp AI Chatbot Project](../README.md)
