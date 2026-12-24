# System Architecture and Workflow

**Developer:** Amaka Blessing Ejibendu

**Project:** SMART AI KITCHEN — AI Complaint CRM

## Architecture Overview

The system uses a modular architecture combining a responsive
web interface, Google Apps Script backend, Gemini AI,
Google Sheets database and management email notifications.

## System Architecture Diagram

```mermaid
flowchart TD
    A[Customer Complaint] --> B[Staff Registration via CRM Dashboard]
    B --> C[Google Apps Script Backend]
    C --> D[Input Validation]
    D --> E[Unique Ticket ID Generation]
    E --> F[Rule-Based Safety Risk Detection]
    F --> G[(Google Sheets Complaints Database)]
    G --> H[Staff Initiates AI Triage]
    H --> I[Gemini 3.5 Flash-Lite]
    I --> J[Structured JSON Response]
    J --> K[Output Validation and Safety Rules]
    K --> L[Update Complaint Database]
    L --> M[Display AI Analysis on Dashboard]
    M --> N{Human Review}
    N --> O[Manager Email Notification]
    N --> P[Complaint Investigation]
    O --> P
    P --> Q[Update Ticket Status]
    Q --> R{Resolution Note Provided?}
    R -->|Yes| S[Close Complaint]
    R -->|No| T[Reject Closure]
    T --> Q
    S --> U[Updated Dashboard Metrics]

    style A fill:#174c45,color:#fff
    style I fill:#4285F4,color:#fff
    style G fill:#188038,color:#fff
    style O fill:#fbbc04,color:#222
    style S fill:#188038,color:#fff
    style T fill:#d93025,color:#fff
```

## Technology Architecture

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | Complaint registration and monitoring dashboard |
| Backend | Google Apps Script | Workflow orchestration and validation |
| AI engine | Gemini 3.5 Flash-Lite | Complaint analysis and response generation |
| Database | Google Sheets | Persistent complaint records |
| Notification | Google MailApp | Management escalation emails |
| Security | Apps Script Properties | Server-side configuration |
| Hosting | Apps Script Web App | Private browser-based application |

## Workflow Explanation

### Stage 1 — Complaint Registration

Staff enter complaint details received through WhatsApp,
phone, email or in-person interactions.

### Stage 2 — Validation and Ticket Generation

The backend validates the required information and creates
a unique complaint reference.

### Stage 3 — Safety Risk Detection

Deterministic keyword-based rules identify certain potential
food safety risks before AI analysis.

Qualifying complaints are immediately marked Urgent.

### Stage 4 — AI Complaint Analysis

Staff initiate Gemini analysis. The AI classifies the
complaint, determines sentiment and priority, generates
a summary, drafts a customer response and recommends
internal corrective action.

### Stage 5 — Structured Output Processing

The backend validates the AI-generated JSON response
and saves the results in Google Sheets.

### Stage 6 — Human Review and Escalation

Staff review the recommended actions before initiating
a management email notification.

Email notification timestamps prevent repeated notification
requests for an already notified ticket.

### Stage 7 — Resolution Management

Complaints progress through Open, In progress and Resolved.

A resolution note is mandatory before closure.

### Stage 8 — Dashboard Monitoring

The dashboard displays:

- Total complaint tickets.
- Open complaints.
- Urgent unresolved complaints.
- Resolved complaints.
- Individual ticket details.
- Status-based complaint filtering.

## Existing Database Integration

The CRM connects to the existing SMART AI KITCHEN
Google Spreadsheet through a dedicated Complaints worksheet.

Existing inventory, menu pricing, AI reporting and
WhatsApp order records remain separate and intact.

## Architectural Limitations

This implementation is a private, single-owner prototype.

Complaint registration is manual. Direct WhatsApp ingestion,
multi-user permissions and automatic customer responses
are future enhancements.

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
