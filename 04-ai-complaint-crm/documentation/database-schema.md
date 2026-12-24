# CRM Database Schema and Data Management

**Developer:** Amaka Blessing Ejibendu

**Database:** Google Sheets

**Worksheet:** Complaints

## Database Overview

The CRM uses a dedicated Complaints worksheet within
the existing SMART AI KITCHEN operational spreadsheet.

Each row represents one customer complaint, identified
by a unique ticket reference.

## Database Schema

| Column | Field | Data Type | Description |
|---|---|---|---|
| A | Ticket ID | String | Unique complaint identifier |
| B | Created at | Timestamp | Complaint registration time |
| C | Customer alias | String | Customer reference or alias |
| D | Channel | Enum | WhatsApp, Phone, Email, In person or Other |
| E | Order reference | String | Optional associated order reference |
| F | Complaint | Text | Original customer complaint |
| G | Category | Enum | Complaint classification |
| H | Sentiment | Enum | Customer sentiment |
| I | Priority | Enum | Complaint urgency level |
| J | AI summary | Text | AI-generated complaint summary |
| K | Suggested reply | Text | AI-generated customer response draft |
| L | Next action | Text | Recommended internal corrective action |
| M | Status | Enum | Complaint lifecycle status |
| N | Updated at | Timestamp | Last recorded update |
| O | Email sent at | Timestamp | Management notification record |
| P | AI state | String | AI processing and review status |
| Q | Resolution note | Text | Staff investigation or resolution details |

## Complaint Categories

- Food quality
- Delivery
- Missing or incorrect order
- Service
- Payment
- Hygiene or safety
- Other

## Priority Levels

| Priority | Interpretation |
|---|---|
| Low | Minor issue suitable for routine review |
| Medium | Standard complaint requiring attention |
| High | Significant complaint requiring prioritization |
| Urgent | Possible safety risk requiring immediate human review |

## Sentiment Classification

- Positive
- Neutral
- Negative
- Unclassified before AI processing

## Complaint Lifecycle

```mermaid
flowchart LR
    A[Open] --> B[In progress]
    B --> C{Resolution note provided?}
    C -->|Yes| D[Resolved]
    C -->|No| E[Reject closure]
    E --> B
```

## Operational Database Integration

| Worksheet | Business Function |
|---|---|
| Form Responses 1 | Operational transaction collection |
| Inventory master | Ingredient management |
| Recipes | Recipe consumption requirements |
| Pricing settings | Target margins and costing rules |
| Inventory | Stock monitoring |
| Menu pricing | Food costing and price recommendations |
| Dashboard | Operational performance |
| AI reports | Management intelligence |
| Validation errors | Transaction validation |
| Orders | WhatsApp order records |
| Complaints | Complaint management and resolution |

## Data Integrity Controls

- Unique ticket identifiers.
- Required complaint fields.
- Valid channel selection.
- Structured AI response validation.
- Spreadsheet formula injection protection.
- Duplicate management notification prevention.
- Mandatory resolution notes before closure.
- Persistent records after browser refresh.
- Script locking for record updates.

## Security and Privacy

The database is private and accessible through the
authorized Google account.

Public portfolio demonstrations use fictional complaints
and customer aliases instead of real customer identities.

Gemini receives complaint text and channel information
for analysis. Staff should exclude personal information
from complaint text before processing.

## Integration Limitations

The order reference enables future cross-referencing
with the Orders worksheet.

Automatic order lookup and relational database joins
are not implemented in the current demonstration.

Google Sheets serves as a lightweight persistent data
store for the private prototype.

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
