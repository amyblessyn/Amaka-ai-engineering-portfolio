# SmartCater AI — System Architecture and Workflow

**Developer:** Amaka Blessing Ejibendu

**Project:** SMART AI KITCHEN — Catering Planning and Food Waste Optimization

## Architecture Overview

SmartCater AI uses a hybrid automation architecture
combining deterministic calculations, generative AI,
persistent data storage and human oversight.

The application connects to the existing restaurant
operational database through Google Apps Script.

## System Architecture Diagram

```mermaid
flowchart TD
    A[Event Planning Dashboard] --> B[Input Validation]
    B --> C[Google Apps Script Backend]
    D[(Inventory Worksheet)] --> E[Deterministic Calculation Engine]
    F[(Recipes Worksheet)] --> E
    G[(Pricing Settings Worksheet)] --> E
    C --> E
    E --> H[Guest and Reserve Portion Calculation]
    H --> I[Meal Allocation]
    I --> J[Ingredient Requirement Aggregation]
    J --> K[Inventory Shortage Detection]
    K --> L[Production Cost and Budget Assessment]
    L --> M[Display Calculated Event Plan]
    M --> N[Save Catering Plan]
    N --> O[(Catering Plans Worksheet)]
    O --> P[Gemini AI Planning Guidance]
    P --> Q[Structured JSON Validation]
    Q --> R[Preparation Timeline]
    Q --> S[Waste Reduction Recommendations]
    Q --> T[Operational Risk Assessment]
    R --> U{Human Management Review}
    S --> U
    T --> U
    U -->|Reviewed| V[Save Reviewed Status]
    U -->|Review Pending| W[Retain Draft Status]
    V --> O
    W --> O

    style A fill:#174c45,color:#fff
    style E fill:#d4a043,color:#222
    style O fill:#188038,color:#fff
    style P fill:#4285F4,color:#fff
    style V fill:#188038,color:#fff
    style W fill:#fbbc04,color:#222
```

## Technology Architecture

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | Responsive catering planning dashboard |
| Backend | Google Apps Script | Validation, calculations and workflow processing |
| AI engine | Gemini 3.5 Flash-Lite | Operational planning intelligence |
| Database | Google Sheets | Existing inventory records and saved catering plans |
| Data exchange | JSON | Structured calculation snapshots and AI outputs |
| Security | Script Properties | Server-side credentials and database configuration |
| Hosting | Apps Script Web App | Private browser-based application |

## Workflow Stages

### Stage 1 — Event Registration

The user enters an event alias, event date, guest count,
reserve percentage, meals, production budget and
preparation period.

### Stage 2 — Input Validation

The backend validates the event requirements and
checks that selected meals have corresponding recipes
and pricing records.

### Stage 3 — Deterministic Calculations

The calculation engine determines:

- Total planned portions.
- Reserve portions.
- Individual meal allocation.
- Required ingredient quantities.
- Available ingredient stock.
- Additional purchasing requirements.
- Production costs.
- Budget surplus or shortfall.
- Estimated cost per guest.

### Stage 4 — Save Catering Plan

A unique catering plan identifier is generated.

The calculation snapshot is saved in the Catering plans
worksheet with an initial Draft status.

### Stage 5 — Generative AI Planning

The verified calculation snapshot is supplied to Gemini.

The AI generates an operational overview, preparation
timeline, waste reduction recommendations and risk checks.

### Stage 6 — Structured Output Validation

The backend validates the expected JSON response
structure before storing the generated recommendations.

### Stage 7 — Human Review

Management reviews the calculations and recommendations.

The plan can be marked Reviewed or retained as Draft.

Review status does not authorize purchases, reserve
stock or confirm customer bookings.

### Stage 8 — Data Persistence

Saved event details, calculation snapshots, AI outputs
and review status remain accessible through the dashboard.

## Integration with Existing Restaurant Systems

```mermaid
flowchart LR
    A[(SMART AI KITCHEN Central Spreadsheet)]
    A --- B[Inventory and Food Costing]
    A --- C[WhatsApp Order Records]
    A --- D[Complaint CRM]
    A --- E[SmartCater AI]
    E --> F[Recipe and Stock Analysis]
    E --> G[Budget Assessment]
    E --> H[AI Catering Intelligence]
```

The catering module reads Inventory, Recipes and Pricing
settings and writes to its dedicated Catering plans worksheet.

Existing order records, complaint records and other
operational worksheets are not modified.

## Architectural Limitations

- The prototype is privately deployed for the owner.
- Stock availability represents a recorded snapshot.
- Catering plans do not reserve or deduct ingredients.
- Purchasing estimates are based on recorded average costs.
- AI recommendations require human validation.
- The Reviewed state records human review rather than
  independently confirming commercial or safety approval.

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
