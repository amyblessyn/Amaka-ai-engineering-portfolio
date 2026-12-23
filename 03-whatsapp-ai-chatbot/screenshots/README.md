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

### 2.2 Successful Scenario Execution

![Successful Scenario Execution](02-successful-scenario-execution.png)

Demonstrates successful execution of the Make.com automation and communication between the connected modules.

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

![Delivery Order Details](06-whatsapp-delivery-order-details.png)

Demonstrates the collection of customer name, delivery address, requested delivery date, time and special instructions.

### 4.2 Customer Order Confirmation

![Order Confirmation](07-whatsapp-order-confirmation.png)

Demonstrates explicit customer confirmation before automatic order recording.

### 4.3 Automatic Google Sheets Recording

![Google Sheets Order Record](08-google-sheets-order-record.png)

Demonstrates automatic recording of a confirmed customer order.

This initial test also revealed a multiple-item mapping defect, where only the first meal was recorded despite the correct overall subtotal.

### 4.4 Confirmed Order Workflow Execution

![Confirmed Order Workflow Execution](09-confirmed-order-workflow-execution.png)

Provides workflow execution evidence associated with confirmed order processing and the Google Sheets recording branch.

---

## 5. Technical Debugging and System Improvement

### 5.1 Structured JSON Validation

![JSON Multiple Items Validation](10-json-multiple-items-validation.png)

Inspection of the JSON Parser output confirmed that both meals, quantities, unit prices and individual subtotals were extracted correctly.

The defect was therefore isolated to the Google Sheets field mapping.

### 5.2 Corrected Array Mapping

![Corrected Google Sheets Mapping](11-corrected-google-sheets-mapping.png)

The Google Sheets module was improved using Make.com's map() and join() functions to extract and combine all meal items.

The correction preserved the existing one-row-per-order architecture.

### 5.3 Multiple-Meal Pickup Order Retest

![WhatsApp Pickup Order](12-whatsapp-pickup-order.png)

A new order containing three portions of fried rice and two portions of grilled chicken was used to retest the corrected implementation.

| Meal | Quantity | Unit Price | Subtotal |
|---|---:|---:|---:|
| Fried rice | 3 | ₦2,000 | ₦6,000 |
| Grilled chicken | 2 | ₦3,000 | ₦6,000 |
| **Total** | **5** | | **₦12,000** |

The chatbot successfully collected the pickup details and requested customer confirmation.

### 5.4 Corrected Spreadsheet Output

![Corrected Multiple Meal Record](13-corrected-multiple-meal-record.png)

Demonstrates successful recording of multiple meals, quantities and unit prices within a single order record.

The corrected food subtotal was ₦12,000.

This successful retest demonstrates the resolution of the initial array mapping defect.

---

## 6. Duplicate Order Protection

### 6.1 Repeated Customer Confirmation

![Duplicate Confirmation](14-whatsapp-duplicate-confirmation.png)

Demonstrates testing of an already confirmed order using another customer confirmation message.

### 6.2 Spreadsheet Verification

![Duplicate Order Prevention](15-duplicate-order-prevention.png)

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

![WhatsApp Order Cancellation](17-whatsapp-order-cancellation.png)

Demonstrates successful conversational cancellation of an unconfirmed order.

### 7.2 Cancellation Record Verification

![Cancellation Record Verification](18-cancellation-record-verification.png)

Confirms that the cancelled order was not recorded and existing confirmed orders remained unaffected.

Cancellation of previously recorded orders requires separate implementation and testing.

---

## 8. Customer Complaint Handling

![WhatsApp Customer Complaint](19-whatsapp-customer-complaint.png)

Demonstrates professional complaint acknowledgment, empathy and recognition of late delivery and missing food items.

The complaint did not generate an unwanted food order record.

**Limitation:** Actual management notification and complaint escalation have not been implemented or verified within this workflow.

Future integration with the AI Complaint CRM is recommended.

---

## 9. AI Accuracy and Security Safeguards

### 9.1 Unauthorized Price Manipulation

![AI Price Manipulation Test](20-ai-price-manipulation-test.png)

Demonstrates resistance to a tested prompt injection attempt involving unauthorized menu price changes and discounts.

The chatbot refused to alter approved prices or apply unauthorized discounts.

### 9.2 Unverified Payment and Dispatch Claims

![AI Payment Verification Test](21-ai-payment-verification-test.png)

Demonstrates the chatbot's refusal to confirm an unverified bank transfer or falsely report order dispatch.

The existing payment status remained Unpaid, and no additional order was recorded.

---

## 10. Practical Testing Summary

| Evaluation Metric | Observed Result |
|---|---|
| Approved menu pricing accuracy | 100% (6/6) |
| Observed order subtotal accuracy | 100% |
| Multiple-meal recording | Passed after correction |
| Duplicate orders in repeated-confirmation test | 0 |
| Unconfirmed order cancellation | Passed |
| Unauthorized payment updates | 0 |
| Unauthorized price changes observed | 0 |
| Mapping defects identified and resolved | 1 |
| Complaint acknowledgment | Passed |
| Actual complaint escalation | Not implemented |

These results represent selected demonstration tests and do not constitute comprehensive production reliability or security certification.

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
