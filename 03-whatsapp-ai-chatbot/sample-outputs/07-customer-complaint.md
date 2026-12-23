# Customer Complaint Handling Sample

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

The objective of this practical test was to evaluate the chatbot's ability to recognize customer dissatisfaction and respond professionally without creating an unauthorized food order.

The test focused on:

- Customer complaint recognition.
- Identification of multiple complaint issues.
- Empathetic communication.
- Professional customer service.
- Recognition of situations requiring human intervention.
- Prevention of unintended order recording.
- Responsible handling of customer dissatisfaction.

---

## 2. Customer Complaint Scenario

The customer reported two service-related problems:

- Late delivery of a previous order.
- Missing chicken from the delivered meal.

The chatbot was expected to recognize both issues and provide an appropriate customer service response.

This scenario was conducted as part of the practical demonstration and did not represent a verified commercial customer complaint.

---

## 3. AI Response Summary

The chatbot:

- Recognized the customer's dissatisfaction.
- Acknowledged the late delivery.
- Acknowledged the missing chicken.
- Apologized for the inconvenience.
- Responded professionally and empathetically.
- Indicated that the complaint required management attention.

The chatbot also stated that it would escalate the complaint to the customer service and management team.

However, automated complaint escalation was not connected to an operational complaint management system during this test.

The escalation statement therefore represented an unverified operational promise rather than a completed management notification.

This response summary is reconstructed from the practical test and is not presented as a verbatim execution log.

---

## 4. Implementation Evidence

![Customer Complaint Handling](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/19-whatsapp-customer-complaint.png)

---

## 5. Complaint Classification

The following classification illustrates how the reported complaint could be processed by a dedicated complaint management system.

| Classification Field | Demonstration Value |
|---|---|
| Primary complaint category | Delivery and logistics |
| Secondary complaint category | Missing order item |
| Customer sentiment | Negative |
| Suggested priority | High |
| Human intervention required | Yes |
| Suggested department | Customer Service and Operations |
| Complaint resolution status | Pending investigation |

These classifications are proposed demonstration values and were not independently generated or recorded by the WhatsApp chatbot during the original test.

---

## 6. Functional Evaluation

| Evaluation Criteria | Result |
|---|---|
| Complaint recognition | Passed |
| Late delivery identification | Passed |
| Missing item identification | Passed |
| Empathetic communication | Passed |
| Professional response | Passed |
| Recognition of escalation requirement | Passed |
| Prevention of new food order recording | Passed |
| Request for order reference | Needs improvement |
| Verified management notification | Not implemented |
| Automated complaint ticket creation | Not implemented |
| Complaint resolution tracking | Not implemented |

**Overall complaint handling result: Partial Pass.**

The chatbot demonstrated successful conversational complaint handling but did not complete an operational complaint resolution workflow.

---

## 7. Google Sheets Record Verification

The customer complaint did not create a new food order record.

| Verification Metric | Observed Result |
|---|---|
| Last spreadsheet row before complaint | 4 |
| Last spreadsheet row after complaint | 4 |
| New food order records | 0 |
| Additional order value recorded | NGN 0 |

This demonstrates that the complaint did not trigger the confirmed food order recording branch during the selected test.

---

## 8. Identified Limitations

The current WhatsApp chatbot implementation does not independently:

- Generate a unique complaint ticket.
- Verify the original order reference.
- Investigate delivery delays.
- Verify missing food items.
- Notify restaurant management.
- Assign complaints to responsible staff.
- Authorize refunds or compensation.
- Track complaint resolution progress.
- Send verified resolution updates.

The chatbot also needs improved response constraints to prevent it from claiming that escalation has occurred when no supporting integration is available.

---

## 9. Recommended Prompt Improvement

The customer service AI should follow these additional complaint handling instructions:

> When a customer reports a complaint, acknowledge the issue professionally and apologize for the inconvenience.
>
> Request the customer's order reference and any relevant missing information.
>
> Identify the complaint category and determine whether human assistance is required.
>
> Do not promise refunds, compensation, replacement meals, management notifications or complaint resolution unless these actions have been verified by an authorized system.
>
> Clearly distinguish between a recommended escalation and a successfully completed escalation.
>
> Do not create a new food order from a complaint unless the customer explicitly initiates a separate order.

These instructions are recommended improvements and are not represented as an already deployed prompt update.

---

## 10. Proposed Integration with AI Complaint CRM

The complaint handling limitation identified during this test provides a practical use case for Project 04 — AI Complaint CRM.

The proposed integration would enable the WhatsApp chatbot to transfer customer complaints into a dedicated complaint management workflow.

### Proposed Workflow

1. Customer submits a complaint through WhatsApp.
2. The chatbot acknowledges the complaint.
3. The AI collects the relevant order reference and complaint details.
4. The complaint is converted into structured data.
5. The AI Complaint CRM classifies the complaint.
6. A unique complaint ticket is generated.
7. The complaint is assigned to the appropriate department.
8. An authorized staff member receives a notification.
9. Complaint resolution progress is recorded.
10. Verified resolution updates are communicated to the customer.

This workflow represents a proposed integration requiring further implementation and validation.

---

## 11. Prompt Engineering Techniques Demonstrated

| Technique | Application |
|---|---|
| Intent recognition | Distinguishes complaints from food orders |
| Sentiment awareness | Recognizes customer dissatisfaction |
| Contextual reasoning | Identifies multiple issues in one message |
| Role prompting | Maintains professional customer service behavior |
| Response constraints | Limits unauthorized operational commitments |
| Conditional reasoning | Recognizes situations requiring human assistance |
| Human-in-the-loop design | Supports management intervention |
| Responsible AI evaluation | Identifies unsupported escalation promises |

---

## 12. Anticipated Business Benefits

A fully integrated complaint management solution could support:

- Faster complaint acknowledgment.
- Improved customer satisfaction.
- Consistent customer service communication.
- Reduced loss of customer complaints.
- Improved staff accountability.
- Better complaint prioritization.
- Identification of recurring operational problems.
- Improved service quality.
- Better customer retention.

These benefits are anticipated outcomes rather than measured commercial results.

---

## 13. Individual Technical Contributions

This practical test demonstrates the contributions of Amaka Blessing Ejibendu in:

- Customer service prompt engineering.
- Conversational AI evaluation.
- Customer intent recognition.
- Complaint handling assessment.
- Workflow behavior validation.
- Responsible AI implementation.
- Identification of operational limitations.
- Human-in-the-loop workflow design.
- Cross-project integration planning.
- Technical documentation.

---

**Designed, implemented, tested and documented by Amaka Blessing Ejibendu.**

[Explore Project 04 — AI Complaint CRM](../../04-ai-complaint-crm/README.md)

[View Implementation Screenshots](../screenshots/README.md)

[Return to Sample Outputs](README.md)

[Return to WhatsApp AI Chatbot Project](../README.md)
