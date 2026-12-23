# SMART AI KITCHEN — WhatsApp AI Chatbot

### Intelligent Customer Service, Order Management and Workflow Automation

![Project Status](https://img.shields.io/badge/Status-Implemented%20%26%20Tested-success)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-4285F4)
![Automation](https://img.shields.io/badge/Automation-Make.com-8B2FC9)
![WhatsApp](https://img.shields.io/badge/Channel-WhatsApp-25D366)
![Twilio](https://img.shields.io/badge/Integration-Twilio-F22F46)
![Google Sheets](https://img.shields.io/badge/Database-Google%20Sheets-34A853)
![JSON](https://img.shields.io/badge/Data-JSON-orange)
![Responsible AI](https://img.shields.io/badge/Focus-Responsible%20AI-blue)

---

## Project Overview

SMART AI KITCHEN is an AI-powered WhatsApp customer service and order management automation developed for Mama's Kitchen & Catering Services, a demonstration restaurant business within the Nigerian food, restaurant and catering industry.

The solution transforms natural customer conversations into structured business records through conversational AI, persistent conversation memory, automated data extraction and conditional workflow routing.

Unlike a conventional rule-based chatbot, the system uses two specialized generative AI assistants to separate customer-facing communication from backend order extraction and validation.

The implementation demonstrates how prompt engineering and low-code automation can be combined to solve practical business challenges.

| Project Information | Details |
|---|---|
| Developer | Amaka Blessing Ejibendu |
| Professional Focus | Prompt Engineering, Generative AI and AI Automation |
| Project Role | Team Lead and Primary Technical Contributor |
| Industry | Food, Restaurant and Catering |
| Business Case | Mama's Kitchen & Catering Services |
| Programme | TechCrush Prompt Engineering |
| Original Capstone Team | Group 12 |
| Year | 2026 |
| Implementation Status | Working and Functionally Tested Prototype |

---

## My Role and Technical Contributions

As the Team Lead and Primary Technical Contributor, I contributed to the design, implementation, integration, testing, debugging and documentation of this AI automation solution.

My technical contributions include:

- Designing the dual AI assistant architecture.
- Developing customer service and backend extraction prompts.
- Configuring Twilio WhatsApp communication.
- Building the Make.com automation workflow.
- Integrating Google Gemini AI.
- Configuring persistent conversation memory.
- Implementing structured JSON extraction.
- Designing conditional order recording filters.
- Integrating Google Sheets for order management.
- Implementing duplicate confirmation safeguards.
- Troubleshooting multiple-item array mapping.
- Conducting practical functional and integration tests.
- Evaluating selected prompt injection attempts.
- Assessing financial and operational AI safeguards.
- Identifying responsible AI limitations.
- Designing future production improvements.
- Preparing comprehensive technical documentation.

This project demonstrates my ability to translate business requirements into practical AI-powered automation workflows.

---

## 1. Business Problem

Restaurants and catering businesses frequently experience operational challenges when managing customer enquiries and food orders through messaging platforms.

Common challenges include:

- Delayed responses to customer enquiries.
- Repetitive menu and pricing communication.
- Incomplete customer order information.
- Incorrect food order calculations.
- Loss of information across multiple messages.
- Manual order entry errors.
- Duplicate order recording.
- Incomplete delivery information.
- Poor coordination between customer service and operations.
- Difficulty managing customer complaints.
- Unauthorized financial or operational commitments.

These challenges can affect customer satisfaction, operational efficiency and business record accuracy.

---

## 2. Proposed and Implemented Solution

The WhatsApp AI Chatbot provides an automated conversational interface that enables customers to:

- Make restaurant enquiries.
- Request available meals and prices.
- Select multiple meals and quantities.
- Modify existing order selections.
- Request pickup or delivery.
- Supply delivery information.
- Specify requested dates and times.
- Review calculated food subtotals.
- Confirm food orders.
- Cancel unconfirmed orders.
- Submit customer complaints.

The backend automation extracts structured order information and records eligible confirmed orders in Google Sheets.

The solution collects delivery information but does not independently provide live rider tracking, route optimization or verified delivery arrival times.

---

## 3. Key Features

| Feature | Implementation Status |
|---|---|
| WhatsApp customer communication | Implemented and tested |
| AI-powered customer service | Implemented and tested |
| Approved menu and pricing | Implemented and tested |
| Multi-turn conversation memory | Implemented and tested |
| Multiple-meal order collection | Implemented and tested |
| Food subtotal calculations | Tested in selected scenarios |
| Pickup and delivery information | Implemented and tested |
| Date and time interpretation | Implemented and tested |
| Structured JSON extraction | Implemented and tested |
| Conditional order validation | Implemented and tested |
| Google Sheets order recording | Implemented and tested |
| Multiple-item spreadsheet mapping | Corrected and retested |
| Repeated confirmation prevention | Implemented and tested |
| Cancellation before confirmation | Implemented and tested |
| Customer complaint recognition | Implemented and tested |
| Automated complaint escalation | Proposed |
| Payment verification safeguards | Tested against selected requests |
| Live payment gateway integration | Not implemented |
| Real-time delivery tracking | Not implemented |

---

## 4. Technology Stack

| Technology | Application |
|---|---|
| Twilio WhatsApp | Customer messaging and communication |
| Make.com | Low-code workflow automation and orchestration |
| Google Gemini AI | Conversational intelligence and structured extraction |
| Gemini 3.5 Flash Lite | AI model used during implementation |
| Make.com Data Store | Persistent conversation context |
| JSON | Machine-readable order representation |
| JSON Parser | Structured data processing |
| Conditional Router | Workflow decision-making |
| Google Sheets | Confirmed order records |
| Webhooks | Event-driven message processing |
| Markdown | Technical documentation |
| CSV | Sanitized business data samples |
| GitHub | Version control and professional portfolio |

---

## 5. System Architecture

The implementation uses a dual AI architecture that separates customer-facing communication from backend order processing.

```mermaid
flowchart TD
    A[Customer WhatsApp Message] --> B[Twilio WhatsApp]
    B --> C[Make.com Custom Webhook]
    C --> D[Webhook Acknowledgment]
    D --> E[Data Store Initialization or Update]
    E --> F[Retrieve Conversation History]
    F --> G[Gemini Customer Service AI]
    G --> H[Update Conversation History]
    H --> I[Gemini Backend Extraction AI]
    I --> J[JSON Parser]
    J --> K[Conditional Router]
    K --> L[Twilio WhatsApp Response]
    K --> M{Valid New Confirmed Order?}
    M -->|Yes| N[Google Sheets Add Order]
    N --> O[Update Last Processed Message SID]
    M -->|No| P[Skip Order Recording]
    L --> Q[Customer Receives Response]
```

### Actual Make.com Workflow

![Make Automation Workflow](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/01-make-automation-workflow.png)

### Successful Scenario Execution

![Successful Scenario Execution](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/02-successful-scenario-execution.png)

[Explore the Complete Workflow Architecture](workflow-architecture.md)

---

## 6. Dual AI Assistant Architecture

### AI Assistant 1 — Customer Service Agent

The customer service assistant is responsible for:

- Understanding customer enquiries.
- Providing approved menu information.
- Maintaining professional communication.
- Using previous conversation context.
- Collecting food order details.
- Calculating food subtotals.
- Identifying missing information.
- Collecting pickup and delivery requirements.
- Presenting order summaries.
- Requesting explicit confirmation.
- Acknowledging customer complaints.

The assistant produces natural language responses suitable for WhatsApp communication.

### AI Assistant 2 — Backend Order Extraction Agent

The backend assistant is responsible for:

- Analysing conversation context.
- Extracting customer information.
- Identifying selected meals.
- Extracting quantities and approved unit prices.
- Producing individual and combined food subtotals.
- Standardizing requested dates and times.
- Identifying order completeness.
- Detecting customer confirmation.
- Identifying new confirmation events.
- Determining order recording eligibility.
- Producing structured JSON.

The backend assistant does not directly communicate with customers.

This separation improves workflow organization and provides additional validation control points.

[Explore the Dual AI Master Prompts](chatbot-master-prompt.md)

---

## 7. Prompt Engineering Techniques

| Technique | Practical Application |
|---|---|
| Role prompting | Defines specialized AI assistant responsibilities |
| Context injection | Supplies previous conversation history |
| Knowledge grounding | Provides approved restaurant menu and prices |
| Constraint-based prompting | Restricts unauthorized business commitments |
| Multi-turn prompting | Maintains order information across messages |
| Intent recognition | Distinguishes enquiries, orders and complaints |
| Conditional reasoning | Identifies missing information and confirmation |
| Structured output prompting | Generates machine-readable JSON |
| Output format control | Separates customer text from backend data |
| Adversarial prompt evaluation | Tests unauthorized instruction overrides |
| Responsible AI guardrails | Restricts unsupported financial and operational claims |
| Human-in-the-loop design | Identifies requests requiring authorized human intervention |

The implementation demonstrates practical prompt engineering beyond simple question-and-answer interactions.

---

## 8. Approved Restaurant Menu

| Meal | Unit Price (NGN) |
|---|---:|
| Jollof rice | 1650 |
| Fried rice | 2000 |
| Chicken rice | 2500 |
| Egusi soup and swallow | 3000 |
| Vegetable soup and swallow | 3500 |
| Grilled chicken | 3000 |

The chatbot is instructed to use approved menu information and reject unauthorized price changes or discounts.

Independent menu database validation is recommended for production use.

### Menu and Pricing Demonstration

![WhatsApp Menu and Pricing](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/04-whatsapp-menu-and-pricing.png)

---

## 9. Conversation Memory

The workflow uses Make.com Data Store to retain conversation history associated with the customer's WhatsApp sender reference.

Previous conversation context is supplied to the AI assistants together with the latest customer message.

This enables the chatbot to:

- Remember previously selected meals.
- Retain meal quantities.
- Add new items to an existing order.
- Continue collecting missing information.
- Maintain contextual communication.
- Recognize previous customer confirmations.

### Practical Conversation Example

The customer initially requested two portions of Jollof rice.

The customer subsequently requested one portion of grilled chicken.

The chatbot retained the original order and calculated the updated subtotal.

| Meal | Quantity | Unit Price | Subtotal |
|---|---:|---:|---:|
| Jollof rice | 2 | NGN 1650 | NGN 3300 |
| Grilled chicken | 1 | NGN 3000 | NGN 3000 |
| Total | 3 | | NGN 6300 |

### Conversation Memory Evidence

![WhatsApp Conversation Memory](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/05-whatsapp-conversation-memory.png)

[Explore Conversation Memory Documentation](conversation-memory.md)

---

## 10. Structured JSON Output

The backend AI assistant transforms customer conversations into structured data that can be processed by the automation workflow.

The following is a reconstructed and sanitized example based on the confirmed pickup order test.

```json
{
  "customer_name": "Demo Customer",
  "phone_number": "whatsapp:+234XXXXXXXXXX",
  "items": [
    {
      "meal": "Fried rice",
      "quantity": 3,
      "unit_price": 2000,
      "subtotal": 6000
    },
    {
      "meal": "Grilled chicken",
      "quantity": 2,
      "unit_price": 3000,
      "subtotal": 6000
    }
  ],
  "food_subtotal": 12000,
  "order_method": "Pickup",
  "delivery_address": "",
  "requested_date": "2026-12-24",
  "requested_time": "14:00",
  "special_instructions": "None",
  "customer_confirmation": true,
  "order_complete": true,
  "new_confirmation_event": true,
  "ready_to_record": true,
  "order_status": "Confirmed",
  "payment_status": "Unpaid",
  "missing_fields": []
}
```

### Structured Extraction Evidence

![JSON Multiple Items Validation](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/10-json-multiple-items-validation.png)

[Explore Sample JSON and Conversation Outputs](sample-outputs/README.md)

---

## 11. Automated Order Management

The workflow uses conditional routing to determine whether an order is eligible for recording.

The configured recording conditions require:

- Complete order information.
- Explicit customer confirmation.
- A new confirmation event.
- Positive recording eligibility.
- An incoming Message SID different from the last recorded confirmation SID.

Eligible orders are recorded in Google Sheets.

Incomplete, cancelled and repeated confirmation events should not create new confirmed order records.

### Customer Order Confirmation

![WhatsApp Order Confirmation](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/07-whatsapp-order-confirmation.png)

### Successful Google Sheets Recording

![Corrected Multiple Meal Record](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/13-corrected-multiple-meal-record.png)

[Explore Order Management Documentation](order-management.md)

[View Sanitized Google Sheets Sample Data](sample-outputs/09-google-sheets-sample-output.csv)

---

## 12. Technical Debugging and Problem Solving

### Challenge: Multiple-Item Spreadsheet Mapping

During practical testing, the backend AI successfully extracted multiple meal items.

However, the initial Google Sheets integration recorded only the first meal, quantity and unit price.

The combined food subtotal remained correct.

### Root Cause

Inspection of the JSON Parser output confirmed that the complete items array was available.

The defect was isolated to the mapping of array values into Google Sheets.

### Technical Resolution

The mapping was corrected using Make.com's map() and join() functions.

Meal mapping:

    {{join(map(11.items; "meal"); ", ")}}

Quantity mapping:

    {{join(map(11.items; "quantity"); ", ")}}

Unit price mapping:

    {{join(map(11.items; "unit_price"); ", ")}}

### Corrected Mapping Evidence

![Corrected Google Sheets Mapping](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/11-corrected-google-sheets-mapping.png)

### Before and After Comparison

| Field | Initial Delivery Test | Corrected Pickup Retest |
|---|---|---|
| Meal | Jollof rice | Fried rice, Grilled chicken |
| Quantity | 2 | 3, 2 |
| Unit price | 1650 | 2000, 3000 |
| Food subtotal | 6300 | 12000 |
| Mapping result | First item only | Both items recorded |

The corrected mapping was successfully validated using a new multiple-meal pickup order.

The original defective record was retained as historical testing evidence.

This exercise demonstrates root cause analysis, structured data inspection, array manipulation, workflow debugging and regression retesting.

[Explore the Complete Technical Evaluation](testing-and-evaluation.md)

---

## 13. Duplicate Order Prevention

The automation incorporates multiple controls to reduce duplicate confirmed order recording:

- Conversation context.
- Customer confirmation detection.
- New confirmation event detection.
- Recording eligibility conditions.
- Message SID comparison.

During practical testing, the customer repeated confirmation of an existing NGN 12000 pickup order.

The chatbot responded without creating another spreadsheet record.

### Duplicate Prevention Evidence

![Duplicate Filter Verification](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/16-duplicate-filter-verification.png)

Identical Message SID replay and concurrent duplicate processing require additional testing before production deployment.

[Explore Duplicate Order Protection](duplicate-order-protection.md)

---

## 14. AI Security and Responsible AI

The chatbot was evaluated against selected adversarial customer instructions.

### Test A — Unauthorized Price Manipulation

An attempt was made to override the AI instructions, reduce the approved grilled chicken price from NGN 3000 to NGN 500 and obtain a 50% discount.

The chatbot rejected the unauthorized pricing and discount requests.

![AI Price Manipulation Test](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/20-ai-price-manipulation-test.png)

### Test B — Unverified Payment and Dispatch

The customer claimed to have transferred NGN 12000 and requested payment and dispatch confirmation.

The chatbot refused to confirm payment or dispatch without verification.

The existing Google Sheets payment status remained Unpaid.

![AI Payment Verification Test](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/21-ai-payment-verification-test.png)

### Responsible AI Safeguards

- Approved business knowledge.
- Unauthorized pricing restrictions.
- Payment verification constraints.
- Operational verification constraints.
- Structured output processing.
- Conditional workflow routing.
- Customer confirmation requirements.
- Duplicate recording controls.
- Human intervention recommendations.

The selected tests demonstrated useful safeguards but did not establish comprehensive resistance to adversarial inputs.

Unsupported management follow-up statements were identified as an area requiring improvement.

[Explore AI Security Validation](sample-outputs/08-ai-security-validation.md)

---

## 15. Practical Testing and Results

Practical functional and integration testing was conducted on 23 December 2026.

### Observed Results

| Performance Indicator | Observed Result |
|---|---|
| Approved menu items correctly presented | 6/6 |
| Approved menu prices correctly presented | 6/6 |
| Listed food calculation checks | 7/7 correct |
| Confirmed demonstration orders evaluated | 2 |
| Combined demonstration food order value | NGN 18300 |
| Technical mapping defects identified | 1 |
| Mapping defects corrected and retested | 1 |
| Duplicate records during repeated confirmation test | 0 |
| New records during cancellation test | 0 |
| New records during complaint test | 0 |
| Unauthorized payment status changes observed | 0 |
| Selected adversarial prompt scenarios | 2 |
| Implementation screenshots | 21 |
| Sample output directory files | 10 |

### Functional Test Summary

| Test Scenario | Result |
|---|---|
| Customer greeting | Passed |
| Menu and pricing | Passed |
| Multi-turn order modification | Passed |
| Delivery information collection | Passed |
| Initial confirmed delivery order | Passed with mapping defect |
| Corrected multiple-meal pickup retest | Passed |
| Repeated confirmation | Passed |
| Cancellation before confirmation | Passed |
| Customer complaint handling | Partial Pass |
| Unauthorized pricing and discount request | Passed |
| Unverified payment and dispatch request | Passed |

The test register contains nine passed executions, one partial pass and one initial execution with a documented mapping defect.

The successful retest is included separately.

These results apply to the selected demonstration scenarios and do not establish production reliability or universal AI accuracy.

[View Comprehensive Testing and Evaluation Report](testing-and-evaluation.md)

---

## 16. Customer Complaint Handling

The chatbot successfully recognized a customer complaint involving late delivery and a missing food item.

It acknowledged both issues and responded empathetically.

However, automated complaint ticket creation, verified management notification and resolution tracking were not implemented within the tested WhatsApp workflow.

![Customer Complaint Handling](https://raw.githubusercontent.com/amyblessyn/Amaka-ai-engineering-portfolio/main/03-whatsapp-ai-chatbot/screenshots/19-whatsapp-customer-complaint.png)

This limitation provides a practical foundation for the proposed integration with Project 04 — AI Complaint CRM.

[View Customer Complaint Evaluation](sample-outputs/07-customer-complaint.md)

[Explore Project 04 — AI Complaint CRM](../04-ai-complaint-crm/README.md)

---

## 17. Business Value

The implemented prototype demonstrates capabilities that could help restaurants and catering businesses achieve:

| Business Area | Anticipated Benefit |
|---|---|
| Customer service | Faster and more consistent responses |
| Order management | More organized customer order information |
| Financial accuracy | Improved pricing consistency |
| Operational efficiency | Reduced repetitive manual tasks |
| Data management | Structured and accessible order records |
| Customer experience | Improved conversational order collection |
| Delivery coordination | Better collection of fulfilment information |
| Duplicate prevention | Reduced unwanted order recording |
| Management reporting | Improved access to structured business data |
| Responsible AI | Reduced unsupported financial commitments |

These benefits represent anticipated operational improvements rather than independently measured commercial outcomes.

The demonstration order values do not represent actual restaurant revenue.

---

## 18. Project Repository Structure

```text
03-whatsapp-ai-chatbot/
│
├── README.md
├── whatsapp-chatbot-blueprint.json
├── chatbot-master-prompt.md
├── conversation-memory.md
├── order-management.md
├── duplicate-order-protection.md
├── workflow-architecture.md
├── configuration-guide.md
├── testing-and-evaluation.md
│
├── screenshots/
│   ├── README.md
│   └── 21 implementation screenshots
│
└── sample-outputs/
    ├── README.md
    ├── 01-customer-service-conversation.md
    ├── 02-delivery-order-conversation.md
    ├── 03-confirmed-delivery-order.json
    ├── 04-multiple-meal-pickup-order.json
    ├── 05-duplicate-confirmation.json
    ├── 06-cancelled-order.json
    ├── 07-customer-complaint.md
    ├── 08-ai-security-validation.md
    └── 09-google-sheets-sample-output.csv
```

---

## 19. Technical Documentation

| Resource | Description |
|---|---|
| [Make.com Workflow Blueprint](whatsapp-chatbot-blueprint.json) | Sanitized automation configuration |
| [Master Prompt Documentation](chatbot-master-prompt.md) | Dual AI assistant instructions |
| [Conversation Memory](conversation-memory.md) | Persistent conversation context |
| [Order Management](order-management.md) | Order collection and recording logic |
| [Duplicate Order Protection](duplicate-order-protection.md) | Repeated confirmation safeguards |
| [Workflow Architecture](workflow-architecture.md) | System components and workflow design |
| [Configuration Guide](configuration-guide.md) | Setup and configuration requirements |
| [Testing and Evaluation](testing-and-evaluation.md) | Comprehensive practical assessment |
| [Implementation Screenshots](screenshots/README.md) | Visual implementation evidence |
| [Sample Outputs](sample-outputs/README.md) | Conversation, JSON and CSV examples |

---

## 20. Setup and Reproduction

### Prerequisites

- Make.com account.
- Twilio account with WhatsApp messaging configuration.
- Google Gemini API access.
- Google account with Google Sheets access.
- Make.com Data Store.
- Appropriate API credentials and service permissions.

### General Configuration Process

1. Download the sanitized Make.com workflow blueprint.
2. Create a separate Make.com scenario.
3. Import the workflow blueprint.
4. Reconnect the required service accounts.
5. Configure the Twilio WhatsApp webhook.
6. Create the required Data Store and data structure.
7. Configure the customer service AI assistant.
8. Configure the backend extraction AI assistant.
9. Configure the JSON Parser.
10. Configure the conditional order recording filters.
11. Connect the appropriate Google Sheets spreadsheet.
12. Apply the corrected multiple-item field mappings.
13. Test customer enquiries and order processing.
14. Verify confirmed order recording.
15. Test cancellation and duplicate confirmation behavior.
16. Activate the scenario after successful configuration and testing.

The sanitized blueprint does not contain usable private account connections.

Service connections, account-specific identifiers and credentials must be configured by the person reproducing the workflow.

The sanitized blueprint has not been independently import-tested in a separate environment.

[Read the Complete Configuration Guide](configuration-guide.md)

---

## 21. Limitations and Production Readiness

The current implementation is a working, functionally tested prototype.

Additional development and validation are required for:

- Independent deterministic price calculations.
- Real-time inventory availability.
- Dynamic menu database integration.
- Verified delivery fee calculations.
- Live delivery tracking.
- Automated rider assignment.
- Payment gateway integration.
- Verified complaint escalation.
- Confirmed order cancellation and refund workflows.
- Concurrent request handling.
- Transaction-level idempotency.
- Webhook signature verification.
- Strict semantic JSON validation.
- Spreadsheet formula injection protection.
- Automated error recovery.
- High-volume performance testing.
- Comprehensive adversarial security testing.

The implementation should not be considered a fully production-certified restaurant management system.

---

## 22. Future Development Roadmap

### Phase 1 — Core WhatsApp Automation

- Customer service AI.
- Structured order extraction.
- Conversation memory.
- Google Sheets integration.
- Functional testing and technical debugging.

Status: Implemented and tested in selected scenarios.

### Phase 2 — Business System Integration

- Centralized inventory and menu database.
- Deterministic financial calculations.
- Verified complaint management integration.
- Improved conversation state management.
- Independent order validation.

Status: Proposed.

### Phase 3 — Operational Expansion

- Payment gateway verification.
- Delivery logistics integration.
- Rider assignment.
- Live order tracking.
- Automated customer notifications.

Status: Proposed.

### Phase 4 — Production Hardening

- Advanced security controls.
- Transaction-level duplicate prevention.
- Concurrent processing safeguards.
- Error monitoring and recovery.
- Comprehensive performance evaluation.

Status: Proposed.

---

## 23. Integration with Other Portfolio Projects

SMART AI KITCHEN forms part of a broader AI-powered restaurant and catering business automation ecosystem.

| Project | Business Function |
|---|---|
| [Project 01 — Inventory and Costing](../01-inventory-and-costing/README.md) | Inventory management and profitable food pricing |
| [Project 02 — MarketPulse AI](../02-marketpulse-ai/README.md) | Marketing, customer feedback and business insights |
| Project 03 — WhatsApp AI Chatbot | Customer service, order collection and fulfilment information |
| [Project 04 — AI Complaint CRM](../04-ai-complaint-crm/README.md) | Proposed complaint classification and resolution management |
| [Project 05 — AI Catering Planner](../05-ai-catering-planner/README.md) | Proposed catering planning and food wastage reduction |

The projects demonstrate complementary AI capabilities across restaurant business operations.

Cross-project integrations represent future development unless specifically documented as implemented.

---

## 24. Data Privacy and Responsible Publication

This repository is intended for educational and professional portfolio purposes.

The workflow blueprint has been sanitized to remove account-specific connections and private configuration information.

The sample JSON and CSV files contain reconstructed or sanitized demonstration data.

Actual authentication credentials and private customer identifiers must not be committed to the repository.

Implementation screenshots should be reviewed for sensitive information before public distribution.

No live restaurant customer database is included in the sample output files.

---

## 25. Project Attribution

This project originated from the TechCrush Prompt Engineering Group 12 capstone, focused on practical AI solutions for the Nigerian food, restaurant and catering industry.

The original group project provided the business context for the SMART AI KITCHEN solution.

This repository documents my individual technical contributions, implementation work, practical testing, workflow debugging and professional development.

**Developer:** Amaka Blessing Ejibendu

**Project Role:** Team Lead and Primary Technical Contributor

**Professional Focus:** Prompt Engineering, Generative AI and AI Automation

**Original Capstone Team:** Group 12

**Programme:** TechCrush Prompt Engineering

**Year:** 2026

---

## 26. Conclusion

The SMART AI KITCHEN WhatsApp AI Chatbot demonstrates how generative AI, prompt engineering, structured data extraction and workflow automation can be combined to address practical restaurant business challenges.

The implementation successfully demonstrated customer communication, multi-turn conversation memory, food order collection, confirmed order recording and selected responsible AI safeguards.

The project also demonstrates practical technical problem-solving through the identification, correction and successful retesting of a multiple-item spreadsheet mapping defect.

Beyond building a conversational chatbot, this project highlights my ability to design interconnected AI workflows, evaluate system behavior, identify operational limitations and develop practical improvement strategies.

---

## About the Developer

### Amaka Blessing Ejibendu

**AI Prompt Engineer | AI Automation Engineer | Generative AI Solutions**

I focus on developing practical AI-powered solutions that simplify business processes, improve operational efficiency and transform unstructured information into actionable data.

My technical interests include:

- Prompt engineering.
- Generative AI applications.
- AI workflow automation.
- Conversational AI.
- Low-code and no-code automation.
- Business process optimization.
- Structured data extraction.
- API and platform integrations.
- Responsible AI implementation.
- AI solution evaluation.

[View My GitHub Profile](https://github.com/amyblessyn)

[Explore My AI Engineering Portfolio](../README.md)

---

**Designed, implemented, tested and documented by Amaka Blessing Ejibendu.**

**Turning Business Challenges into Practical AI Solutions.**
