# SmartCater AI — Database Schema and Data Management

**Developer:** Amaka Blessing Ejibendu

**Database:** Google Sheets

**Primary Worksheet:** Catering plans

## Database Overview

SmartCater AI integrates with the existing SMART AI
KITCHEN operational spreadsheet.

The application reads existing inventory, recipe and
pricing information while maintaining a separate
worksheet for catering event records.

## 1. Catering Plans Database Schema

| Column | Field | Data Type | Description |
|---|---|---|---|
| A | Plan ID | String | Unique catering plan identifier |
| B | Created at | Timestamp | Plan creation time |
| C | Event alias | String | Event reference or descriptive name |
| D | Event date | Date | Scheduled catering date |
| E | Guests | Integer | Expected number of guests |
| F | Buffer % | Number | Additional portion percentage |
| G | Planned portions | Integer | Total portions including reserves |
| H | Menu allocation | String | Selected meals and allocated portions |
| I | Budget NGN | Number | Available production budget |
| J | Production cost NGN | Number | Estimated total production cost |
| K | Purchasing estimate NGN | Number | Additional ingredient purchase estimate |
| L | Budget balance NGN | Number | Budget surplus or shortfall |
| M | Status | String | Draft or Reviewed |
| N | Snapshot JSON | JSON | Saved calculation data |
| O | AI recommendations JSON | JSON | Gemini-generated planning recommendations |
| P | Updated at | Timestamp | Most recent recorded update |

## 2. Existing Inventory Data

The Inventory worksheet provides ingredient availability
and recorded average costs.

| Field | Purpose |
|---|---|
| Ingredient | Ingredient identifier |
| Unit | Measurement unit |
| Stock | Recorded available ingredient quantity |
| Average cost | Recorded average cost per unit |

## 3. Recipe Management Data

The Recipes worksheet supplies standardized ingredient
quantities for each menu item.

| Field | Purpose |
|---|---|
| Meal | Menu item identifier |
| Ingredient | Required ingredient |
| Quantity per portion | Ingredient quantity for one meal portion |

## 4. Pricing Configuration Data

The Pricing settings worksheet provides additional
production cost information.

| Field | Purpose |
|---|---|
| Meal | Menu item identifier |
| Packaging and other direct cost | Additional direct cost per portion |
| Overhead per portion | Allocated overhead cost per portion |

## 5. Database Integration Architecture

```mermaid
flowchart TD
    A[(Inventory)] --> D[SmartCater Calculation Engine]
    B[(Recipes)] --> D
    C[(Pricing Settings)] --> D
    D --> E[Calculated Event Snapshot]
    E --> F[(Catering Plans)]
    F --> G[Gemini AI]
    G --> H[Structured AI Recommendations]
    H --> F
    F --> I[Saved Plans Dashboard]
    I --> J[Human Review]
    J --> F
```

## 6. Example Calculation Snapshot

The following is an illustrative subset of the saved
calculation snapshot for the wedding demonstration.

```json
{
  "alias": "Demo Wedding Reception",
  "date": "2027-01-15",
  "guests": 150,
  "buffer": 5,
  "total": 158,
  "reserve": 8,
  "budget": 650000,
  "production": 176911.80,
  "purchasing": 0,
  "balance": 473088.20,
  "menu": [
    {
      "meal": "Jollof rice",
      "portions": 95
    },
    {
      "meal": "Chicken rice",
      "portions": 63
    }
  ]
}
```

## 7. Plan Status Management

| Status | Description |
|---|---|
| Draft | Saved catering plan awaiting management review |
| Reviewed | Management has reviewed calculations and AI recommendations |

```mermaid
flowchart LR
    A[Calculated Preview] --> B[Saved Draft]
    B --> C[AI Planning Guidance]
    C --> D{Human Review}
    D -->|Completed| E[Reviewed]
    D -->|Pending| B
```

## 8. Verified Demonstration Records

| Event | Guests | Planned Portions | Production Cost | Budget Balance | Status |
|---|---:|---:|---:|---:|---|
| Demo Wedding Reception | 150 | 158 | NGN 176,911.80 | NGN 473,088.20 | Reviewed |
| Demo Corporate Conference | 500 | 550 | NGN 649,746.43 | NGN -349,746.43 | Draft |

The records above originate from fictional events used
during live functional testing.

## 9. Data Integrity Controls

- Unique catering plan identifiers.
- Required event input validation.
- Valid recipe and ingredient references.
- Numeric quantity and cost validation.
- Deterministic ingredient aggregation.
- Structured AI output validation.
- Spreadsheet formula injection safeguards.
- Script locking for record updates.
- Persistent calculation snapshots.
- Recorded review status.

## 10. Data Management and Security

The application accesses the existing operational
spreadsheet through server-side configuration.

API credentials and private spreadsheet identifiers
are excluded from public source files.

The existing inventory, recipe and pricing worksheets
are read during calculations but are not modified.

Saved calculations represent a snapshot at the time
of planning. They do not guarantee future stock
availability or supplier prices.

Event aliases are excluded from the data sent to
Gemini for planning recommendations.

## 11. Integration Limitations

Google Sheets serves as a lightweight persistent
database for the private catering prototype.

The application does not automatically:

- Reserve or deduct inventory.
- Generate purchase orders.
- Verify supplier quotations.
- Confirm catering bookings.
- Synchronize saved historical plans with later stock changes.

These capabilities may be considered for a future
production implementation.

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
