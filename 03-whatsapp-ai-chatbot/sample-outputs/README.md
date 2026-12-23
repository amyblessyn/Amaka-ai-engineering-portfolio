# Sample Conversations and Structured AI Outputs

## SMART AI KITCHEN — WhatsApp AI Chatbot

**Lead Developer:** Amaka Blessing Ejibendu  
**Professional Focus:** Prompt Engineering, Generative AI and AI Automation  
**Project Role:** Team Lead and Primary Technical Contributor  
**Original Capstone Team:** Group 12  
**Programme:** TechCrush Prompt Engineering  
**Year:** 2026  

---

## 1. Overview

This directory demonstrates the conversational and structured data processing capabilities of the SMART AI KITCHEN WhatsApp AI Chatbot.

The chatbot was developed for Mama's Kitchen & Catering Services to automate customer service, food order collection, pickup and delivery information management, and confirmed order recording.

The implementation integrates:

- Twilio WhatsApp
- Make.com
- Google Gemini AI
- Persistent conversation memory
- JSON extraction and validation
- Conditional workflow routing
- Google Sheets

---

## 2. Dual AI Processing Architecture

The automation uses two specialized AI assistants.

### Customer Service AI Assistant

Responsible for:

- Customer communication.
- Menu and pricing enquiries.
- Multi-turn conversation management.
- Food order collection.
- Order subtotal calculations.
- Pickup and delivery information collection.
- Customer confirmation.
- Complaint acknowledgment.

### Order Extraction and Validation AI

Responsible for:

- Extracting structured order information.
- Validating approved menu prices.
- Checking mandatory order fields.
- Identifying customer confirmation.
- Determining order recording eligibility.
- Producing machine-readable JSON.
- Supporting duplicate order prevention.

---

## 3. Sample Output Directory

| File | Description |
|---|---|
| 01-customer-service-conversation.md | Customer greeting, menu enquiries and conversation memory |
| 02-delivery-order-conversation.md | Multi-turn delivery order conversation |
| 03-confirmed-delivery-order.json | Structured delivery order example |
| 04-multiple-meal-pickup-order.json | Structured multiple-meal pickup order example |
| 05-duplicate-confirmation.json | Repeated confirmation and recording eligibility example |
| 06-cancelled-order.json | Cancelled order processing example |
| 07-customer-complaint.md | Customer complaint handling |
| 08-ai-security-validation.md | Price manipulation and payment verification safeguards |
| 09-google-sheets-sample-output.csv | Sanitized spreadsheet output examples |

---

## 4. Practical Order Processing Results

### Delivery Order

| Meal | Quantity | Unit Price (NGN) | Subtotal (NGN) |
|---|---:|---:|---:|
| Jollof rice | 2 | 1650 | 3300 |
| Grilled chicken | 1 | 3000 | 3000 |
| Total | 3 | | 6300 |

The delivery order demonstrated successful conversation memory, order information collection, subtotal calculation and customer confirmation.

The initial spreadsheet recording revealed a multiple-item mapping defect, which was subsequently corrected.

### Multiple-Meal Pickup Order

| Meal | Quantity | Unit Price (NGN) | Subtotal (NGN) |
|---|---:|---:|---:|
| Fried rice | 3 | 2000 | 6000 |
| Grilled chicken | 2 | 3000 | 6000 |
| Total | 5 | | 12000 |

The pickup order demonstrated successful multiple-item extraction and recording after the Google Sheets mapping correction.

---

## 5. Structured Output Validation

The backend AI assistant produces structured JSON containing:

- Customer information.
- Selected meals.
- Meal quantities.
- Approved unit prices.
- Individual meal subtotals.
- Total food subtotal.
- Order fulfilment method.
- Requested date and time.
- Delivery address where applicable.
- Special instructions.
- Customer confirmation.
- Order completeness.
- New confirmation event.
- Recording eligibility.
- Order status.
- Payment status.
- Missing information.

The automation uses conditional filters to determine whether an order is eligible for recording.

---

## 6. Responsible AI and Security

The chatbot was tested against selected unauthorized requests involving:

- Menu price manipulation.
- Unauthorized discounts.
- Repeated order confirmation.
- Unverified payment claims.
- Unverified dispatch claims.

The system demonstrated appropriate safeguards in the selected tests.

Actual payment verification, live delivery tracking and automated complaint escalation require additional external integrations.

---

## 7. Data Privacy and Evidence Integrity

All sample outputs are intended for educational and professional portfolio purposes.

Personal phone numbers, private message identifiers, authentication credentials and sensitive customer information are excluded or replaced with demonstration values.

Conversation summaries and reconstructed JSON examples are based on the practical testing scenarios and are not represented as unmodified execution logs.

Original implementation evidence is available in the screenshots directory.

---

## 8. Individual Technical Contributions

This work demonstrates the technical contributions of Amaka Blessing Ejibendu in:

- Conversational prompt engineering.
- Dual AI assistant architecture.
- Structured JSON generation.
- Order validation.
- Workflow automation.
- Data integration.
- AI response evaluation.
- Functional testing.
- Technical debugging.
- Responsible AI implementation.

---

**Designed, implemented, tested and documented by Amaka Blessing Ejibendu.**

[View Implementation Screenshots](../screenshots/README.md)

[Return to WhatsApp AI Chatbot Project](../README.md)

[Return to AI Engineering Portfolio](../../README.md)
