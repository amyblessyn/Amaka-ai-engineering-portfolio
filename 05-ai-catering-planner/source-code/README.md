# SmartCater AI — Application Source Code

**Developer:** Amaka Blessing Ejibendu

## Source Files

| File | Description |
|---|---|
| Code.gs | Google Apps Script backend, catering calculation engine, Gemini API integration, database management and input validation. |
| Index.html | Responsive catering planning dashboard built with HTML, CSS and JavaScript. |

## Core Functionality

- Guest count and contingency portion calculations.
- Multi-meal portion allocation.
- Recipe-based ingredient aggregation.
- Inventory availability assessment.
- Purchasing shortage calculations.
- Food production costing.
- Budget surplus and shortfall detection.
- AI-generated catering recommendations.
- Persistent event records.
- Human review workflow.

## Operational Integration

The application reads existing restaurant records from
the Inventory, Recipes and Pricing settings worksheets.

Calculated plans and AI recommendations are stored in
a dedicated Catering plans worksheet.

The application does not modify existing inventory
quantities or authorize purchases.

## Security

Spreadsheet identifiers and Gemini API credentials
are configured using Google Apps Script Properties.

Private credentials must never be committed to GitHub.

## Implementation Status

The application was privately deployed and functionally
tested using simulated catering events for 150 and
500 guests.

## Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
