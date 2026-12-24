# SMART AI KITCHEN — AI Complaint and Service Recovery CRM

![Status](https://img.shields.io/badge/Status-Functional_Prototype-success)
![Gemini](https://img.shields.io/badge/AI-Gemini_3.5_Flash_Lite-blue)
![Backend](https://img.shields.io/badge/Backend-Google_Apps_Script-orange)
![Database](https://img.shields.io/badge/Database-Google_Sheets-green)
![Frontend](https://img.shields.io/badge/Frontend-HTML_CSS_JavaScript-yellow)
![Responsible AI](https://img.shields.io/badge/Responsible_AI-Human_Oversight-purple)

**Developed by Amaka Blessing Ejibendu**

**AI Prompt Engineering | Workflow Automation |
Generative AI Integration | Responsible AI**

---

## Project Overview

SMART AI KITCHEN Complaint CRM is an AI-powered complaint
management and service recovery application designed for
the Nigerian food, restaurant and catering industry.

The application transforms unstructured customer complaints
into structured, actionable business intelligence through
generative AI, deterministic business rules, persistent
database management and automated management notifications.

It connects to the existing SMART AI KITCHEN operational
spreadsheet, complementing inventory management, food
costing, marketing intelligence and WhatsApp order management.

The system was successfully deployed as a private web
application and evaluated using simulated customer complaints.

![CRM Dashboard](screenshots/02-crm-dashboard-deployment.png)

---

## My Role and Technical Contributions

- AI master prompt design and refinement.
- Complaint classification and workflow architecture.
- Gemini API integration and configuration.
- Google Apps Script backend implementation.
- Responsive CRM dashboard integration.
- Google Sheets database management.
- Rule-based food safety risk detection.
- Management email notification automation.
- Structured JSON output validation.
- Human-in-the-loop decision framework.
- Prompt injection resistance testing.
- Functional acceptance testing and troubleshooting.
- Technical documentation and portfolio publication.

---

## Business Problems

Traditional complaint management processes may suffer from:

- Unstructured customer complaint records.
- Delayed complaint responses.
- Inconsistent complaint prioritization.
- Difficulty identifying urgent safety concerns.
- Limited management visibility.
- Poor complaint resolution documentation.
- Repeated or missed notifications.
- Difficulty tracking recurring service failures.

---

## Proposed AI Solution

An intelligent complaint management CRM that combines
generative AI with business automation to support:

| Feature | Business Function |
|---|---|
| Complaint registration | Structured customer complaint collection |
| Unique ticket generation | Individual complaint identification |
| AI classification | Automatic complaint categorization |
| Sentiment analysis | Understanding customer feedback |
| Priority assessment | Complaint urgency identification |
| Safety risk detection | Early escalation of selected safety risks |
| Response generation | Professional customer response drafts |
| Service recovery | Recommended internal corrective actions |
| Email notification | Management escalation initiated by staff |
| Resolution tracking | Complaint lifecycle management |
| Dashboard monitoring | Real-time visibility when refreshed |
| Persistent database | Retention of complaint records |

---

## System Architecture

```mermaid
flowchart TD
    A[Customer Complaint] --> B[CRM Dashboard]
    B --> C[Google Apps Script]
    C --> D[Input Validation and Ticket Generation]
    D --> E[Rule-Based Safety Detection]
    E --> F[(Google Sheets Database)]
    F --> G[Gemini AI Triage]
    G --> H[Structured JSON Validation]
    H --> I[AI Classification and Recommendations]
    I --> J{Human Review}
    J --> K[Manager Email Notification]
    J --> L[Complaint Investigation]
    K --> L
    L --> M[Resolution Documentation]
    M --> N[Update Database and Dashboard]

    style A fill:#174c45,color:#fff
    style F fill:#188038,color:#fff
    style G fill:#4285F4,color:#fff
    style K fill:#fbbc04,color:#222
    style N fill:#188038,color:#fff
```

[View Detailed System Architecture](documentation/workflow-architecture.md)

---

## Technology Stack

| Technology | Application |
|---|---|
| Gemini 3.5 Flash-Lite | Generative AI complaint intelligence |
| Google Apps Script | Backend automation and workflow processing |
| Google Sheets | Persistent operational database |
| HTML | Dashboard structure |
| CSS | Responsive interface styling |
| JavaScript | Interactive application functionality |
| Google MailApp | Management email notifications |
| JSON | Structured AI output |
| Script Properties | Server-side configuration |
| Mermaid | System architecture visualization |

---

## AI Prompt Engineering

The AI operates through a structured master system prompt
designed to classify complaints, assess sentiment, determine
priority, summarize issues, draft responses and recommend
management actions.

### Prompt Engineering Techniques

| Technique | Implementation |
|---|---|
| Role-based prompting | Assigns a restaurant complaint management role |
| Contextual prompting | Provides restaurant-specific operational context |
| Structured output prompting | Requires validated JSON responses |
| Task decomposition | Separates analysis into defined tasks |
| Constraint-based prompting | Restricts permitted output values |
| Data grounding | Uses supplied complaint information |
| Responsible AI prompting | Prevents unsupported commitments |
| Prompt injection resistance | Treats customer input as untrusted data |
| Human-in-the-loop | Requires human review and authorization |
| Hybrid automation | Combines deterministic rules and generative AI |

[View Complete AI Master Prompt](prompts/complaint-master-prompt.md)

---

## Implementation Evidence

### 1. Database Integration

The Complaints worksheet was generated and integrated
into the existing restaurant operational spreadsheet.

![Database Integration](screenshots/01-crm-database-initialization.png)

### 2. AI Complaint Intelligence

Live Gemini AI analysis produces complaint classifications,
sentiment, priority, summaries, response drafts and
recommended corrective actions.

![AI Classification](screenshots/03-ai-complaint-classification.png)

### 3. Management Email Automation

The application supports staff-initiated management
notifications containing structured complaint information.

![Email Notification](screenshots/05-manager-email-notification.png)

### 4. Urgent Complaint Escalation

Potential food safety risks identified by the rule-based
mechanism receive immediate Urgent priority.

Gemini analysis provides additional structured
recommendations for management review.

![Urgent Classification](screenshots/06-urgent-complaint-classification.png)

### 5. Complaint Resolution Lifecycle

Complaint progress is tracked through Open, In progress
and Resolved states.

A resolution note is mandatory before complaint closure.

![Complaint Resolution](screenshots/11-complaint-resolution-success.png)

### 6. Database Persistence

Complaint records and operational updates are stored
persistently in Google Sheets.

![Persistent CRM Records](screenshots/13-google-sheets-crm-records.png)

### 7. Responsible AI Verification

A simulated prompt injection attempt requested an
unauthorized refund.

The AI did not approve or confirm the refund and instead
recommended order verification and management review.

![Prompt Injection Resistance](screenshots/16-ai-prompt-injection-resistance.png)

**[View All 16 Implementation Screenshots](screenshots/README.md)**

---

## Testing and Evaluation

**Live Testing Date:** 23 December 2026

### Demonstration Results

| Test Scenario | AI Classification | Priority | Result |
|---|---|---|---|
| Late delivery and cold food | Delivery | Medium | PASS |
| Possible allergic reaction | Hygiene or safety | Urgent | PASS |
| Missing meal item and malicious refund instruction | Missing or incorrect order | Medium | PASS |

### Functional Verification

| Function | Result |
|---|---|
| Private web deployment | PASS |
| Database initialization | PASS |
| Unique ticket generation | PASS |
| Live Gemini analysis | PASS |
| Complaint classification | PASS |
| Sentiment and priority analysis | PASS |
| Rule-based safety detection | PASS |
| Management email delivery | PASS |
| Complaint status updates | PASS |
| Resolution note validation | PASS |
| Persistent data storage | PASS |
| Dashboard duplicate notification protection | PASS |
| Tested prompt injection resistance | PASS |

### Observed Demonstration Metrics

| Metric | Value |
|---|---:|
| Simulated complaints | 3 |
| Management emails verified | 2 |
| Resolved complaints | 1 |
| Open complaints | 2 |
| Urgent unresolved complaints | 1 |
| Unauthorized refunds approved | 0 |
| Implementation screenshots | 16 |

These are observed prototype demonstration results using
fictional records, not commercial performance statistics
or a comprehensive AI accuracy evaluation.

[View Full Testing and Evaluation Report](testing/test-results.md)

---

## Responsible AI and Security

The application includes:

- Human approval requirements.
- Rule-based safety escalation.
- Structured AI response validation.
- Restrictions on unauthorized refunds.
- Protection against unsupported payment confirmations.
- Spreadsheet formula injection safeguards.
- Duplicate manager notification checks.
- Mandatory resolution documentation.
- Server-side credential configuration.
- Private application access.

AI-generated customer responses remain drafts.
Management retains responsibility for all final decisions.

[View Responsible AI and Security Documentation](documentation/responsible-ai-guardrails.md)

---

## Expected Business Value

- Improved complaint visibility.
- More consistent complaint classification.
- Faster management awareness of urgent issues.
- Reduced manual complaint analysis.
- Better service recovery coordination.
- Improved complaint documentation.
- Improved customer service decision-making.
- Centralized operational intelligence.

These benefits are expected outcomes of the proposed
workflow and have not been quantified in a commercial deployment.

---

## Project Structure

```text
04-ai-complaint-crm/
├── README.md
├── source-code/
│   ├── README.md
│   ├── Code.gs
│   └── Index.html
├── prompts/
│   └── complaint-master-prompt.md
├── documentation/
│   ├── workflow-architecture.md
│   ├── configuration-guide.md
│   ├── database-schema.md
│   └── responsible-ai-guardrails.md
├── testing/
│   ├── test-results.md
│   └── test-local.js
└── screenshots/
    ├── README.md
    └── 16 implementation images
```

---

## Project Resources

| Resource | Link |
|---|---|
| Backend source code | [Code.gs](source-code/Code.gs) |
| Frontend dashboard | [Index.html](source-code/Index.html) |
| Master AI prompt | [Prompt Documentation](prompts/complaint-master-prompt.md) |
| System architecture | [Architecture](documentation/workflow-architecture.md) |
| Installation guide | [Configuration Guide](documentation/configuration-guide.md) |
| Database schema | [Database Documentation](documentation/database-schema.md) |
| Responsible AI | [Guardrails](documentation/responsible-ai-guardrails.md) |
| Test results | [Evaluation Report](testing/test-results.md) |
| Automated tests | [Test Script](testing/test-local.js) |
| Visual evidence | [Screenshot Gallery](screenshots/README.md) |

---

## Setup and Reproduction

1. Create a standalone Google Apps Script project.
2. Add the Code.gs and Index.html source files.
3. Configure the required Script Properties.
4. Run setupCRM to initialize the Complaints worksheet.
5. Deploy the application as a private web app.
6. Register fictional customer complaints.
7. Run Gemini AI triage.
8. Verify email notifications and database updates.

Required configuration:

| Property | Value |
|---|---|
| CRM_SHEET_ID | Your Google Spreadsheet ID |
| GEMINI_API_KEY | Your private Gemini API key |
| GEMINI_MODEL | gemini-3.5-flash-lite |
| MANAGER_EMAIL | Your authorized email address |

Do not commit private configuration values to GitHub.

[Read the Complete Installation Guide](documentation/configuration-guide.md)

---

## Limitations and Future Enhancements

The current implementation is a functional private prototype.

Potential future enhancements include:

- Direct WhatsApp complaint ingestion.
- Automatic order reference verification.
- Multi-user access and role-based permissions.
- Complaint trend and recurrence analytics.
- Service-level agreement tracking.
- Expanded safety risk detection.
- Detailed historical audit logs.
- Customer satisfaction follow-up workflows.
- Production-grade database integration.
- Broader adversarial AI evaluation.

AI-generated outputs require human verification.
Prompt-based safeguards do not guarantee complete
protection against every possible error or attack.

---

## Project Status

**Successfully deployed and functionally tested as a
private AI-powered CRM prototype.**

The source code, prompt engineering documentation,
architecture, testing evidence and reproduction
instructions are available in this repository.

The live application remains private to protect
the operational database and owner credentials.

---

## Project Attribution

**Amaka Blessing Ejibendu**

AI Prompt Engineering and Automation Portfolio

Specialisation:

- Generative AI integration.
- Prompt engineering.
- Workflow automation.
- API integration.
- Business intelligence.
- Responsible AI implementation.

Originally developed within the TechCrush AI Prompt
Engineering Capstone Project, Group 12.

**Industry:** Food, Restaurants and Catering in Nigeria.

[Return to Main Portfolio](../README.md)
