# SmartCater AI — Catering Planning and Food Waste Optimization

![Status](https://img.shields.io/badge/Status-Functional_Prototype-success)
![AI](https://img.shields.io/badge/AI-Gemini_3.5_Flash_Lite-blue)
![Backend](https://img.shields.io/badge/Backend-Google_Apps_Script-orange)
![Database](https://img.shields.io/badge/Database-Google_Sheets-green)
![Frontend](https://img.shields.io/badge/Frontend-HTML_CSS_JavaScript-yellow)
![Automation](https://img.shields.io/badge/Automation-Hybrid_AI-purple)
![Responsible AI](https://img.shields.io/badge/Responsible_AI-Human_Oversight-success)

**Developed by Amaka Blessing Ejibendu**

**AI Prompt Engineering | Workflow Automation |
Generative AI Integration | Business Intelligence**

---

## Project Overview

SmartCater AI is an intelligent catering planning and food
waste optimization application developed for SMART AI KITCHEN,
a fictional Nigerian restaurant and catering business.

The application combines deterministic mathematical
calculations, generative AI, persistent data management
and human oversight to support efficient catering operations.

It integrates directly with existing restaurant recipe,
inventory and pricing records to calculate meal portions,
ingredient requirements, purchasing shortages, production
costs and budget variance.

Gemini AI interprets these calculations and generates
preparation timelines, waste reduction recommendations
and operational risk assessments.

The application was successfully deployed and functionally
tested using simulated catering events for 150 and 500 guests.

![SmartCater AI Dashboard](screenshots/02-smartcater-dashboard-deployment.png)

---

## My Role and Technical Contributions

- AI master prompt design and structured output engineering.
- Hybrid AI automation architecture.
- Catering workflow design and implementation.
- Deterministic guest and portion calculations.
- Multi-meal allocation logic.
- Recipe-based ingredient requirement aggregation.
- Inventory shortage detection.
- Food production costing and budget variance analysis.
- Gemini API integration and configuration.
- Google Apps Script backend implementation.
- Existing Google Sheets database integration.
- Responsive dashboard development and deployment.
- Human-in-the-loop review framework.
- Numerical validation and troubleshooting.
- Functional testing and technical documentation.
- Responsible AI implementation.

---

## Business Problems

Traditional catering operations frequently face challenges
such as:

- Uncertain guest attendance.
- Inaccurate food quantity estimation.
- Excessive food preparation.
- Ingredient shortages.
- Unnecessary purchasing.
- Difficulty estimating production costs.
- Catering budget overruns.
- Poor preparation coordination.
- Limited operational visibility.
- Food wastage and inconsistent portion control.

---

## Proposed AI Solution

An integrated catering planning assistant combining
mathematical business logic and generative AI.

| Feature | Business Function |
|---|---|
| Guest planning | Determine expected catering requirements |
| Reserve portion calculation | Manage attendance uncertainty |
| Multi-meal allocation | Distribute portions across selected meals |
| Recipe-based calculations | Determine ingredient requirements |
| Inventory integration | Compare requirements with available stock |
| Purchasing assessment | Calculate additional ingredient quantities |
| Production costing | Estimate full catering production costs |
| Budget monitoring | Identify estimated surplus or shortfall |
| AI preparation timeline | Recommend preparation milestones |
| Food waste optimization | Recommend portion and ingredient controls |
| Risk assessment | Highlight operational planning concerns |
| Human review | Record management oversight |
| Persistent database | Save and retrieve catering plans |

---

## System Architecture

```mermaid
flowchart TD
    A[Event Planning Dashboard] --> B[Input Validation]
    B --> C[Google Apps Script Backend]
    D[(Inventory)] --> E[Deterministic Calculation Engine]
    F[(Recipes)] --> E
    G[(Pricing Settings)] --> E
    C --> E
    E --> H[Portion and Ingredient Calculations]
    H --> I[Stock and Purchasing Assessment]
    I --> J[Production Cost and Budget Analysis]
    J --> K[(Saved Catering Plan)]
    K --> L[Gemini AI Planning Intelligence]
    L --> M[Structured JSON Validation]
    M --> N[Preparation Timeline]
    M --> O[Waste Reduction Recommendations]
    M --> P[Operational Risk Assessment]
    N --> Q{Human Review}
    O --> Q
    P --> Q
    Q -->|Reviewed| R[Record Reviewed Status]
    Q -->|Pending| S[Retain Draft Status]
    R --> K
    S --> K

    style A fill:#174c45,color:#fff
    style E fill:#d4a043,color:#222
    style K fill:#188038,color:#fff
    style L fill:#4285F4,color:#fff
    style R fill:#188038,color:#fff
    style S fill:#fbbc04,color:#222
```

[View Detailed System Architecture](documentation/workflow-architecture.md)

---

## Technology Stack

| Technology | Application |
|---|---|
| Gemini 3.5 Flash-Lite | Generative catering recommendations |
| Google Apps Script | Backend automation and business calculations |
| Google Sheets | Integrated operational database |
| HTML | Dashboard structure |
| CSS | Responsive interface design |
| JavaScript | Interactive functionality |
| JSON | Structured calculation and AI data |
| Script Properties | Server-side configuration |
| Mermaid | Technical architecture visualization |
| Node.js | Local automated calculation tests |

---

## Hybrid AI Automation Approach

The application separates mathematical calculations
from generative AI recommendations.

### Deterministic Calculation Engine

- Guest and reserve portion calculations.
- Multi-meal allocation.
- Ingredient quantity aggregation.
- Inventory shortage detection.
- Purchasing estimates.
- Production cost calculation.
- Budget variance assessment.

### Generative AI Intelligence

- Catering planning overview.
- Preparation timeline generation.
- Food waste reduction recommendations.
- Operational risk identification.
- Management checks.

### Human Management

- Verify stock and supplier prices.
- Review budgets and operational feasibility.
- Approve purchasing decisions.
- Verify safe food handling procedures.
- Review AI-generated recommendations.

[View Calculation Engine Documentation](documentation/calculation-engine.md)

---

## AI Prompt Engineering Techniques

| Technique | Application |
|---|---|
| Role-based prompting | Defines a catering operations assistant |
| Contextual prompting | Provides Nigerian restaurant context |
| Data-grounded prompting | Uses calculated operational snapshots |
| Structured output prompting | Requires valid JSON responses |
| Constraint-based prompting | Restricts invented quantities and costs |
| Task decomposition | Separates planning, waste reduction and risks |
| Prompt injection mitigation | Treats supplied data as information |
| Responsible AI | Restricts unsupported operational commitments |
| Human-in-the-loop | Requires management review |
| Hybrid AI automation | Combines deterministic logic and generative AI |

[View Complete AI Master Prompt](prompts/catering-master-prompt.md)

---

## Implementation Evidence

### 1. Integrated Restaurant Database

SmartCater AI uses the existing operational spreadsheet
and creates a dedicated Catering plans worksheet.

![Database Integration](screenshots/01-catering-database-initialization.png)

### 2. Catering Quantity and Cost Calculation

Demonstrates the calculation of 158 meal portions
for 150 expected guests.

![Catering Calculation](screenshots/03-catering-plan-calculation.png)

### 3. AI Preparation Planning

Gemini generates preparation milestones using the
specified event requirements and preparation period.

![AI Preparation Timeline](screenshots/07-ai-preparation-timeline.png)

### 4. Food Waste Reduction

AI-generated recommendations support portion control,
ingredient monitoring and reduced unnecessary purchases.

![AI Waste Reduction](screenshots/08-ai-food-waste-reduction.png)

### 5. Inventory Shortage Detection

The 500-guest scenario identifies additional ingredient
requirements based on existing inventory records.

![Inventory Shortages](screenshots/14-inventory-shortage-detection.png)

### 6. Budget Risk Detection

The system identifies an estimated production budget
shortfall of NGN 349,746.43.

![Budget Shortfall](screenshots/15-budget-shortfall-detection.png)

### 7. AI Operational Risk Assessment

Gemini recognizes insufficient inventory and inadequate
budget while recommending human management review.

![AI Risk Analysis](screenshots/16-ai-stock-and-budget-risk-analysis.png)

**[View All 16 Implementation Screenshots](screenshots/README.md)**

---

## Testing and Evaluation

Testing was conducted in December 2026 using fictional
catering scenarios.

### Live Demonstration Results

| Metric | Wedding Reception | Corporate Conference |
|---|---:|---:|
| Expected guests | 150 | 500 |
| Reserve percentage | 5% | 10% |
| Planned portions | 158 | 550 |
| Reserve portions | 8 | 50 |
| Jollof rice portions | 95 | 275 |
| Chicken rice portions | 63 | 275 |
| Available budget | NGN 650,000.00 | NGN 300,000.00 |
| Production cost | NGN 176,911.80 | NGN 649,746.43 |
| Purchasing estimate | NGN 0.00 | NGN 78,117.43 |
| Budget balance | NGN 473,088.20 | NGN -349,746.43 |
| Cost per guest | NGN 1,179.41 | NGN 1,299.49 |
| Preparation days | 2 | 3 |
| Final status | Reviewed | Draft |

### Inventory Shortage Verification

| Ingredient | Required | Available | Additional Purchase |
|---|---:|---:|---:|
| Chicken | 55 kg | 35 kg | 20 kg |
| Oil | 16.5 litres | 13.4 litres | 3.1 litres |
| Rice | 82.5 kg | 122 kg | 0 kg |
| Tomatoes | 22 kg | 21.4 kg | 0.6 kg |

### Functional Verification

| Test | Result |
|---|---|
| Database initialization | PASS |
| Private web deployment | PASS |
| Guest and reserve calculations | PASS |
| Multi-meal allocation | PASS |
| Recipe-based ingredient calculation | PASS |
| Inventory sufficiency assessment | PASS |
| Purchasing shortage detection | PASS |
| Production costing | PASS |
| Positive budget balance | PASS |
| Negative budget balance | PASS |
| Live Gemini integration | PASS |
| AI preparation timeline | PASS |
| Food waste recommendations | PASS |
| Human review workflow | PASS |
| Persistent database records | PASS |

### Demonstration Summary

| Metric | Observed Value |
|---|---:|
| Simulated catering events | 2 |
| Total simulated guests | 650 |
| Total planned portions | 708 |
| Total reserve portions | 58 |
| AI-generated catering plans | 2 |
| Reviewed plans | 1 |
| Draft plans | 1 |
| Detected budget shortfall | NGN 349,746.43 |
| Implementation screenshots | 16 |

These figures are actual prototype demonstration outputs
using fictional event scenarios.

They are not commercial performance statistics or
measured food waste reduction outcomes.

[View Full Testing and Evaluation Report](testing/test-results.md)

---

## Database Integration

SmartCater AI operates alongside existing restaurant
management modules within a shared Google Spreadsheet.

```mermaid
flowchart LR
    A[(SMART AI KITCHEN Central Database)]
    A --- B[Inventory and Food Costing]
    A --- C[WhatsApp Order Records]
    A --- D[Complaint CRM]
    A --- E[SmartCater AI]
    E --> F[Catering Plans]
    E --> G[AI Planning Recommendations]
```

The application reads Inventory, Recipes and Pricing
settings and saves outputs to the Catering plans worksheet.

It does not replace or automatically modify existing
inventory, order or complaint records.

[View Database Schema](documentation/database-schema.md)

---

## Responsible AI and Security

The application incorporates:

- Deterministic numerical calculations.
- Data-grounded AI recommendations.
- Structured JSON validation.
- Human review requirements.
- Inventory shortage detection.
- Budget variance assessment.
- Server-side credential management.
- Spreadsheet formula injection safeguards.
- Private web application access.
- Restrictions on unauthorized purchasing.
- Protection against automatic inventory deductions.

AI-generated recommendations remain advisory and require
management verification.

[View Responsible AI Documentation](documentation/responsible-ai-guardrails.md)

---

## Expected Business Value

- Improved catering planning accuracy.
- Reduced unnecessary ingredient purchasing.
- Better budget visibility.
- Earlier identification of ingredient shortages.
- Improved portion control.
- More structured preparation schedules.
- Reduced risk of overproduction.
- Improved management decision-making.
- Better use of existing restaurant operational data.

These are expected operational benefits and have not
been quantified in a commercial deployment.

---

## Project Structure

```text
05-ai-catering-planner/
├── README.md
├── source-code/
│   ├── README.md
│   ├── Code.gs
│   └── Index.html
├── prompts/
│   └── catering-master-prompt.md
├── documentation/
│   ├── workflow-architecture.md
│   ├── configuration-guide.md
│   ├── database-schema.md
│   ├── calculation-engine.md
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
| AI master prompt | [Prompt Documentation](prompts/catering-master-prompt.md) |
| Workflow architecture | [System Architecture](documentation/workflow-architecture.md) |
| Configuration guide | [Installation Guide](documentation/configuration-guide.md) |
| Database schema | [Database Documentation](documentation/database-schema.md) |
| Calculation engine | [Calculation Logic](documentation/calculation-engine.md) |
| Responsible AI | [Operational Guardrails](documentation/responsible-ai-guardrails.md) |
| Test results | [Evaluation Report](testing/test-results.md) |
| Automated tests | [Test Script](testing/test-local.js) |
| Visual evidence | [Screenshot Gallery](screenshots/README.md) |

---

## Setup and Reproduction

1. Create a standalone Google Apps Script project.
2. Add Code.gs and Index.html.
3. Prepare the required Google Sheets worksheets.
4. Configure the required Script Properties.
5. Run setupCatering.
6. Deploy the application privately.
7. Enter a fictional catering event.
8. Calculate and save the catering plan.
9. Generate Gemini AI recommendations.
10. Review and verify the results.

### Required Configuration

| Property | Value |
|---|---|
| CATER_SHEET_ID | Your Spreadsheet ID |
| GEMINI_API_KEY | Your private Gemini API key |
| GEMINI_MODEL | gemini-3.5-flash-lite |

Never commit private configuration values to GitHub.

[Read the Complete Configuration Guide](documentation/configuration-guide.md)

---

## Limitations and Future Enhancements

The application is a functional private prototype.

Potential future enhancements include:

- Automated manager email reports.
- Supplier quotation integration.
- Inventory reservation workflows.
- Purchase order generation with human approval.
- Guest attendance prediction.
- Catering sales quotation generation.
- Multi-course menu planning.
- Food waste tracking and historical analytics.
- Multi-user access and role-based permissions.
- Production-grade database integration.
- Expanded adversarial and operational testing.

Saved calculations represent a snapshot of recorded data.

They do not guarantee future inventory availability,
supplier prices, food safety or catering feasibility.

---

## Project Status

**Successfully deployed and functionally tested as a
private AI-powered catering planning prototype.**

Source code, AI prompts, system architecture, calculation
logic, testing results and implementation evidence are
available in this repository.

The live application remains private to protect the
operational database and owner credentials.

---

## Project Attribution

**Amaka Blessing Ejibendu**

AI Prompt Engineering and Automation Portfolio

Specialisation:

- AI prompt engineering.
- Generative AI integration.
- Intelligent workflow automation.
- API integration.
- Deterministic business calculations.
- Operational business intelligence.
- Responsible AI implementation.

Originally developed within the TechCrush AI Prompt
Engineering Capstone Project, Group 12.

**Industry:** Food, Restaurants and Catering in Nigeria.

[Return to Main Portfolio](../README.md)
