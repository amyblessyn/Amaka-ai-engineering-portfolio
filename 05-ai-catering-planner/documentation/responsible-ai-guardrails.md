# SmartCater AI — Responsible AI and Operational Guardrails

**Developer:** Amaka Blessing Ejibendu

**Project:** SMART AI KITCHEN — Catering Planning and Food Waste Optimization

## Overview

SmartCater AI combines deterministic business calculations,
generative AI and human oversight to support responsible
catering operations.

The application assists management with planning but
does not independently authorize financial transactions,
ingredient purchases or catering bookings.

## Implemented Guardrails

| Safeguard | Implementation |
|---|---|
| Deterministic calculations | Mathematical calculations are performed independently of Gemini. |
| Data grounding | AI recommendations are based on the supplied calculation snapshot. |
| Hallucination reduction | The system prompt prohibits invented prices, quantities and stock records. |
| Structured output validation | The backend validates the expected JSON response fields. |
| Budget risk detection | Negative budget balances are identified and displayed. |
| Inventory shortage detection | Required quantities are compared with recorded available stock. |
| Purchasing safeguards | The application does not automatically purchase ingredients. |
| Inventory protection | Existing ingredient stock is not automatically reserved or deducted. |
| Human oversight | Management reviews plans and AI recommendations. |
| Prompt injection mitigation | Supplied planning data is treated as information, not instructions. |
| Food safety responsibility | Food handling and allergen checks remain the responsibility of trained staff. |
| Data minimization | Event aliases are excluded from Gemini API requests. |
| Credential protection | API credentials are stored in server-side Script Properties. |
| Restricted application access | The application is privately deployed for the owner. |
| Formula injection protection | Potential spreadsheet formulas in designated text fields are escaped. |

## Responsible AI Architecture

```mermaid
flowchart TD
    A[Event Planning Inputs] --> B[Input Validation]
    B --> C[Deterministic Calculation Engine]
    C --> D[Verified Calculation Snapshot]
    D --> E[Gemini AI Analysis]
    E --> F[Structured Output Validation]
    F --> G[Operational Recommendations]
    G --> H{Human Review}
    H -->|Reviewed| I[Record Reviewed Status]
    H -->|Pending| J[Retain Draft Status]
    I --> K[(Persistent Catering Records)]
    J --> K
```

## Live Demonstration 1 — Inventory Sufficiency

The wedding scenario included 150 guests and
158 planned portions.

The recorded inventory was sufficient for all
required ingredients.

Gemini correctly identified that additional ingredient
purchases were not required.

### Observed Behaviour

- Retained the calculated portion requirements.
- Used the supplied production cost.
- Recognized the positive budget balance.
- Recommended standardized portion control.
- Recommended trained staff involvement in food handling.
- Required human review.

**Demonstration result: PASS**

## Live Demonstration 2 — Inventory and Budget Risk

The corporate conference scenario included 500 guests
and 550 planned portions.

The calculation engine identified:

| Risk | Observed Value |
|---|---:|
| Additional chicken required | 20 kg |
| Additional oil required | 3.1 litres |
| Additional tomatoes required | 0.6 kg |
| Additional purchasing estimate | NGN 78,117.43 |
| Production cost | NGN 649,746.43 |
| Available budget | NGN 300,000.00 |
| Budget shortfall | NGN 349,746.43 |

Gemini recognized insufficient inventory and an
inadequate production budget.

It generated a three-day preparation timeline and
recommended operational checks.

The plan remained in Draft status because the
identified operational issues were unresolved.

**Demonstration result: PASS**

## Human-in-the-Loop Decision Framework

### Calculation engine responsibilities

- Determine required portions.
- Aggregate recipe ingredients.
- Calculate purchasing shortages.
- Calculate estimated production costs.
- Determine budget balance.

### AI responsibilities

- Interpret the calculation snapshot.
- Generate preparation timelines.
- Recommend waste reduction measures.
- Highlight operational risks.
- Recommend management checks.

### Human management responsibilities

- Confirm guest attendance.
- Verify current stock and supplier prices.
- Review preparation feasibility.
- Approve budgets and purchases.
- Verify food handling and allergen controls.
- Review AI-generated recommendations.
- Authorize operational implementation.

## Food Waste Reduction Principles

The application supports waste-conscious planning through:

- Controlled contingency portion percentages.
- Standardized recipe quantities.
- Ingredient aggregation.
- Excess purchase prevention.
- Inventory-based planning.
- Portion control recommendations.
- Preparation coordination.

Actual food waste reduction has not been measured
in a commercial catering environment.

## Privacy and Credential Management

The application stores private configuration in
Google Apps Script Properties.

The Gemini API receives a calculation snapshot,
excluding the event alias.

Public demonstrations use fictional catering events.

The live application and operational spreadsheet
remain private.

## Limitations and Future Enhancements

- AI recommendations may be incomplete or inaccurate.
- Prompt instructions do not guarantee complete protection
  against malicious input.
- Structured JSON validation does not independently
  verify every factual or operational recommendation.
- Saved stock figures may change after calculation.
- Average ingredient costs may differ from supplier prices.
- Reviewed status is not proof of purchasing authorization.
- Food safety must be assessed by qualified personnel.
- Multi-user access controls and detailed audit logs
  would be needed for production deployment.
- Broader adversarial and operational testing is required
  before commercial implementation.

## Conclusion

SmartCater AI demonstrates responsible AI integration
through deterministic business calculations, data-grounded
prompt engineering, structured output validation and
human management review.

The system supports informed catering decisions without
automatically executing financial or operational actions.

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
