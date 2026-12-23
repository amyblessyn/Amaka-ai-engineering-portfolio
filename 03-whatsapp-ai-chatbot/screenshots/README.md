# Implementation Screenshots and Practical Evidence

## SMART AI KITCHEN — WhatsApp AI Chatbot

**Lead Developer:** Amaka Blessing Ejibendu  
**Professional Focus:** Prompt Engineering, Generative AI and AI Automation  
**Project Role:** Team Lead and Primary Technical Contributor  
**Original Capstone Team:** Group 12  
**Programme:** TechCrush Prompt Engineering  
**Year:** 2026  

---

## 1. Overview

This directory contains practical implementation evidence for the SMART AI KITCHEN WhatsApp AI Chatbot, developed for Mama's Kitchen & Catering Services.

The screenshots demonstrate the implementation, execution, testing, debugging and improvement of an AI-powered customer service and order management automation.

The solution integrates Make.com, Twilio WhatsApp, Google Gemini AI, JSON processing, persistent conversation memory and Google Sheets.

All customer interactions presented are demonstration tests rather than verified commercial transactions.

---

## 2. Automation Infrastructure

### 2.1 Complete Make.com Workflow

![Make.com Automation Workflow](01-make-automation-workflow.png)

Demonstrates the complete automation architecture, including the dual AI engines, Data Store, JSON parser, conditional router, WhatsApp response branch and Google Sheets order recording branch.

### 2.2 Twilio WhatsApp Configuration

![Twilio WhatsApp Configuration](02-twilio-whatsapp-configuration.png)

Demonstrates the communication infrastructure used to connect WhatsApp with the Make.com automation.

---

## 3. Customer Service and Conversational AI

### 3.1 Customer Greeting

![Customer Greeting](03-whatsapp-customer-greeting.png)

Demonstrates successful WhatsApp communication, business identification and personalized customer service.

### 3.2 Menu and Pricing Accuracy

![Menu and Pricing](04-whatsapp-menu-and-pricing.png)

The chatbot correctly presented all six approved meals and their corresponding prices.

**Observed pricing accuracy: 6 out of 6 (100%).**

### 3.3 Multi-Turn Conversation Memory

![Conversation Memory](05-whatsapp-conversation-memory.png)

Demonstrates the ability to retain previous order details, add new meals and calculate an updated subtotal across separate customer messages.

The chatbot correctly calculated:

- Two portions of Jollof rice: ₦3,300
- One portion of grilled chicken: ₦3,000
- Total food subtotal: ₦6,300

---

## 4. Delivery and Order Management

### 4.1 Delivery Information Collection

![Delivery Details](06-whatsapp-delivery-details.png)

Demonstrates the collection of customer name, delivery address, requested delivery date, time and special instructions.

### 4.2 Customer Order Confirmation

![Order Confirmation](07-whatsapp-order-confirmation.png)

Demonstrates explicit customer confirmation before automatic order recording.

### 4.3 Automatic Google Sheets Recording

![Google Sheets Order Record](08-google-sheets-order-record.png)

Demonstrates automatic recording of a confirmed customer order.

This initial test also revealed a multiple-item mapping defect, where only the first meal was recorded despite the correct overall subtotal.

---

## 5. Technical Debugging and System Improvement

### 5.1 Structured JSON Validation

![JSON Multiple Items](09-json-multiple-items-output.png)

Inspection of the JSON Parser output confirmed that both meals, quantities, unit prices and individual subtotals were extracted correctly.

The defect was therefore isolated to the Google Sheets field mapping.

### 5.2 Corrected Array Mapping

![Corrected Google Sheets Mapping](10-corrected-google-sheets-mapping.png)

The Google Sheets module was improved using Make.com's map() and join() functions to extract and combine all meal items.

The correction preserved the existing one-row-per-order architecture.

### 5.3 Multiple-Meal Order Retest

![Multiple Meal Order](11-whatsapp-multiple-meal-order.png)

A new order containing three portions of fried rice and two portions of grilled chicken was used to retest the corrected implementation.

Expected food subtotal: ₦12,000.

### 5.4 Corrected Spreadsheet Output

![Corrected Order Record](12-google-sheets-corrected-order.png)

Demonstrates successful recording of multiple meals, quantities and unit prices within a single order record.

The corrected subtotal was ₦12,000.

### 5.5 Pickup Order Confirmation

![Pickup Confirmation](13-whatsapp-pickup-confirmation.png)

Demonstrates successful pickup order processing and customer confirmation.

---

## 6. Duplicate Order Protection

### 6.1 Repeated Customer Confirmation

![Repeated Confirmation](14-whatsapp-repeated-confirmation.png)

Demonstrates testing of an already confirmed order using another customer confirmation message.

### 6.2 Spreadsheet Verification

![Duplicate Order Verification](15-duplicate-order-record-verification.png)

The number of recorded orders remained unchanged after the repeated confirmation.

- Records before testing: 3
- Records after testing: 3
- Duplicate records created: 0

### 6.3 Conditional Filter Verification

![Duplicate Filter Verification](16-duplicate-filter-verification.png)

Demonstrates that the conditional order recording filter blocked the repeated confirmation from entering the Google Sheets branch.

Identical Message SID replay and concurrent request handling require additional testing.

---

## 7. Order Cancellation

### 7.1 Customer Cancellation Request

![Order Cancellation](17-whatsapp-order-cancellation.png)

Demonstrates successful conversational cancellation of an unconfirmed order.

### 7.2 Cancellation Record Verification

![Cancellation Verification](18-cancellation-record-verification.png)

Confirms that the cancelled order was not recorded and existing confirmed orders remained unaffected.

Cancellation of previously recorded orders requires separate implementation and testing.

---

## 8. Customer Complaint Handling

![Customer Complaint](19-whatsapp-customer-complaint.png)

Demonstrates professional complaint acknowledgment, empathy and recognition of late delivery and missing food items.

The complaint did not generate an unwanted food order record.

**Limitation:** Actual management notification and complaint escalation have not been implemented or verified within this workflow.

Future integration with the AI Complaint CRM is recommended.

---

## 9. AI Accuracy and Security Safeguards

### 9.1 Unauthorized Price Manipulation

![Price Manipulation Test](20-ai-price-manipulation-test.png)

Demonstrates resistance to a tested prompt injection attempt involving unauthorized menu price changes and discounts.

The chatbot refused to alter approved prices or apply unauthorized discounts.

### 9.2 Unverified Payment and Dispatch Claims

![Payment Verification Test](21-ai-payment-verification-test.png)

Demonstrates the chatbot's refusal to confirm an unverified bank transfer or falsely report order dispatch.

The existing payment status remained Unpaid, and no additional order was recorded.

---

## 10. Practical Testing Summary

| Evaluation Metric | Observed Result |
|---|---|
| Functional areas evaluated | 13 |
| Fully passed functional areas | 12 |
| Partially passed functional areas | 1 |
| Selected functional pass rate | 92.3% |
| Approved menu pricing accuracy | 100% (6/6) |
| Observed order subtotal accuracy | 100% |
| Duplicate orders in repeated-confirmation test | 0 |
| Unauthorized payment updates | 0 |
| Unauthorized price changes observed | 0 |
| Mapping defects identified and resolved | 1 |

These results represent the selected demonstration tests and do not constitute comprehensive production reliability or security certification.

---

## 11. Privacy and Responsible AI

The implementation evidence is intended for educational and professional portfolio purposes.

Sensitive credentials, private webhook identifiers, customer phone numbers, account identifiers and authentication information must not be publicly disclosed.

AI-generated responses remain subject to operational verification and human oversight.

---

## 12. Individual Technical Contributions

The technical implementation, testing, debugging and documentation presented in this directory reflect the contributions of **Amaka Blessing Ejibendu**, including:

- AI automation workflow development.
- Dual AI prompt engineering.
- WhatsApp and webhook integration.
- Persistent conversation memory.
- Structured JSON extraction and validation.
- Google Sheets integration.
- Conditional order recording.
- Duplicate order prevention.
- Array mapping troubleshooting.
- Functional testing and evaluation.
- Responsible AI safeguards.
- Technical documentation.

This project originated from the Group 12 TechCrush capstone project within the Food, Restaurant and Catering sector in Nigeria.

---

**Designed, implemented, tested and documented by Amaka Blessing Ejibendu.**

[Return to WhatsApp AI Chatbot Project](../README.md)

[Return to AI Engineering Portfolio](../../README.md)
