# Smart Inventory and Food Costing Automation

### SMART AI KITCHEN — Mama's Kitchen

![Status](https://img.shields.io/badge/Status-Implemented_Prototype-success)
![OpenAI](https://img.shields.io/badge/AI-OpenAI-412991)
![Google Sheets](https://img.shields.io/badge/Google-Sheets-34A853)
![Apps Script](https://img.shields.io/badge/Google-Apps_Script-4285F4)
![Prompt Engineering](https://img.shields.io/badge/Prompt-Engineering-blue)
![Industry](https://img.shields.io/badge/Industry-Food_and_Catering-orange)

**Lead Developer:** Amaka Blessing Ejibendu  
**Professional Focus:** Prompt Engineering, Generative AI and AI Automation  
**Project Role:** Team Lead and Primary Technical Contributor

---

## Project Overview

Smart Inventory and Food Costing Automation is an AI-powered business operations prototype designed to address inventory management, food production costing and profitable menu pricing challenges within Nigeria's food, restaurant and catering sector.

The solution integrates Google Forms, Google Sheets, Google Apps Script and the OpenAI Responses API to automate operational data collection, financial calculations, business analysis and management reporting.

This project was developed as part of the TechCrush Prompt Engineering Capstone, Group 12, using SMART AI KITCHEN (Mama's Kitchen) as a demonstration business.

## Business Problems

- Poor inventory management.
- Unexpected ingredient shortages.
- Inaccurate food production costing.
- Difficulty determining profitable selling prices.
- Unmonitored food wastage.
- Limited visibility into business performance.
- Time-consuming manual reporting.

## Proposed Solution

An integrated AI-powered automation workflow that:

- Collects daily operational transactions.
- Tracks ingredient purchases, usage, waste and sales.
- Calculates weighted average inventory costs.
- Updates ingredient stock quantities.
- Identifies low-stock items.
- Calculates recipe-based production costs.
- Recommends selling prices using target margins.
- Generates business performance indicators.
- Produces AI-powered management reports.
- Delivers reports to management through email.
- Identifies invalid operational records.

## Technology Stack

| Technology | Purpose |
|---|---|
| Google Forms | Operational data collection |
| Google Sheets | Data storage and reporting |
| Google Apps Script | Workflow automation |
| JavaScript | Business calculation logic |
| OpenAI Responses API | AI-powered analysis |
| Prompt Engineering | Structured AI instructions |
| JSON | Structured data exchange |
| Gmail / MailApp | Management report delivery |
| Mermaid | Technical architecture documentation |
| GitHub | Documentation and version control |

## System Architecture

![SMART AI KITCHEN System Architecture](screenshots/08-system-architecture.png)

The system integrates operational data collection, automated inventory management, food costing, business performance analysis and AI-powered management reporting.

[View detailed workflow architecture](workflow-architecture.md)

## Key Features

### 1. Automated Inventory Management

Tracks ingredient purchases, usage, food wastage and recipe-based stock deductions.

Calculates inventory quantities, weighted average costs, stock valuation and reorder indicators.

### 2. Automated Food Production Costing

Calculates meal production costs using ingredient quantities, inventory costs, direct extras and allocated overhead.

### 3. Profitable Menu Pricing

Uses a target profit margin to calculate recommended selling prices.

**Formula:**

Selling Price = Total Production Cost / (1 - Target Margin)

Recommended prices are rounded upward to the nearest NGN 50.

### 4. Business Performance Dashboard

Provides visibility into:

- Sales revenue.
- Direct cost of sales.
- Gross profit.
- Gross profit margin.
- Portions sold.
- Food wastage cost.
- Inventory value.
- Reorder indicators.
- Rejected transactions.

### 5. AI-Powered Management Analysis

Uses engineered prompts to transform structured business data into actionable management insights.

The AI is instructed to:

- Use supplied business figures only.
- Identify inventory risks.
- Analyse food wastage.
- Evaluate food costing and pricing.
- Recommend three prioritized management actions.
- Distinguish gross profit from net profit.
- Explain missing information.
- Avoid fabricated prices and business figures.

### 6. Automated Email Reporting

Management reports can be delivered to a configured email address using Google Apps Script and time-driven triggers.

### 7. Transaction Validation

Invalid or incomplete transactions are identified and recorded in a dedicated validation worksheet.

---

## Practical Implementation

### 01 — Operational Data Collection

![Google Form](screenshots/01-google-form.png)

Google Forms provides a structured interface for recording daily restaurant operational transactions.

### 02 — Automated Inventory Management

![Inventory Management](screenshots/02-inventory-management.png)

Inventory records provide visibility into ingredient quantities, weighted average costs and stock status.

### 03 — Food Costing and Menu Pricing

![Menu Pricing](screenshots/03-food-costing-and-menu-pricing.png)

Recipe-based costing and target margins support informed selling price recommendations.

### 04 — Business Performance Dashboard

![Business Dashboard](screenshots/04-business-performance-dashboard.png)

Operational records are transformed into meaningful business performance indicators.

### 05 — AI-Generated Management Report

![AI Management Report](screenshots/05-ai-generated-management-report.png)

Structured business data is analysed using the OpenAI Responses API and an engineered prompt.

### 06 — Automated Management Email

![Management Email](screenshots/06-automated-management-email.png)

Management insights are delivered to a configured email address.

### 07 — Google Apps Script Execution

![Apps Script Execution](screenshots/07-apps-script-execution.png)

Execution records document practical workflow implementation.

---

## Demonstration Results

The following results were obtained from a demonstration business dataset.

| Business Indicator | Reported Result |
|---|---:|
| Sales revenue | NGN 32,000 |
| Direct cost of sales | NGN 11,538 |
| Gross profit | NGN 20,462 |
| Gross profit margin | 63.94% |
| Portions sold | 20 |
| Revenue per portion | NGN 1,600 |
| Direct cost per portion | NGN 576.90 |
| Gross profit per portion | NGN 1,023.10 |
| Food wastage cost | NGN 2,420 |
| Inventory value | NGN 312,342 |
| Reorder items | 0 |
| Rejected records | 1 |

These figures represent demonstration results, not actual commercial restaurant performance or measured financial improvements.

## Prompt Engineering Methodology

| Technique | Practical Application |
|---|---|
| Role prompting | Nigerian restaurant business analyst |
| Contextual prompting | SMART AI KITCHEN business context |
| Instruction prompting | Defined analytical responsibilities |
| Task decomposition | Inventory, costing and financial analysis |
| Constraint-based prompting | Restriction to supplied figures |
| Structured output prompting | Standardized report sections |
| Output format control | Professional plain-text reporting |
| Grounding | Analysis of structured operational data |
| Hallucination mitigation | Restrictions against invented figures |
| Iterative prompting | Evaluation and refinement of AI outputs |

### Prompt Refinement and Optimization

The initial AI-generated reports contained Markdown formatting symbols that reduced readability in Google Sheets.

The prompt was refined to require:

- Professional plain-text formatting.
- Standardized section headings.
- Individual KPI presentation.
- Numbered management recommendations.
- Nigerian Naira currency formatting.
- Explicit financial safeguards.
- Clear handling of missing information.

The updated report demonstrated improved visible formatting while preserving the existing automation logic.

[View master prompt and refinement documentation](inventory-master-prompt.md)

## Testing and Validation

Selected financial calculations were independently checked for arithmetic consistency.

| Validation Check | Result |
|---|---|
| Gross profit calculation | Passed |
| Gross profit margin calculation | Passed |
| Revenue per portion | Passed |
| Direct cost per portion | Passed |
| Gross profit per portion | Passed |
| AI output formatting | Improved |
| Management email delivery | User-confirmed |
| Transaction rejection | Demonstrated |
| Apps Script execution | User-confirmed |
| Scheduled trigger verification | Further testing required |
| Comprehensive edge-case testing | Pending |

[View comprehensive testing and evaluation report](testing-and-evaluation.md)

## Project Files

| File | Description |
|---|---|
| [apps-script.gs](apps-script.gs) | Automation source code |
| [inventory-master-prompt.md](inventory-master-prompt.md) | Master prompt and refinement |
| [workflow-architecture.md](workflow-architecture.md) | Technical workflow documentation |
| [testing-and-evaluation.md](testing-and-evaluation.md) | Testing and validation report |
| [sample-inventory.csv](sample-inventory.csv) | Sample ingredient inventory |
| [sample-recipes.csv](sample-recipes.csv) | Sample recipe quantities |
| [sample-pricing-settings.csv](sample-pricing-settings.csv) | Sample pricing configuration |
| [sample-transactions.csv](sample-transactions.csv) | Demonstration transactions |
| [screenshots](screenshots/) | Practical implementation evidence |

## Setup and Reproduction

### Prerequisites

- Google account.
- Google Apps Script access.
- OpenAI API account.
- Valid OpenAI API key.
- Available API credits.
- Access to a supported OpenAI model.

### Installation Instructions

1. Create a new standalone Google Apps Script project.
2. Copy the contents of apps-script.gs into the editor.
3. Open Project Settings.
4. Configure the required Script Properties.
5. Run the setup function once.
6. Authorize the requested Google permissions.
7. Run showLinks to retrieve the generated resource links.
8. Open the generated Google Form and spreadsheet.
9. Submit demonstration transactions.
10. Verify inventory, menu pricing and dashboard updates.
11. Run dailyReport to test AI reporting.

### Script Properties

| Property | Purpose |
|---|---|
| OPENAI_API_KEY | Private OpenAI API credential |
| OPENAI_MODEL | Supported OpenAI model identifier |
| MANAGER_EMAIL | Optional management report recipient |
| SHEET_ID | Generated spreadsheet identifier |
| FORM_ID | Generated Google Form identifier |

The setup function generates and stores the spreadsheet and form identifiers.

**Important:**

- Never publish API keys or private credentials.
- Run setup only once for a new installation.
- Repeated setup may create duplicate resources and triggers.
- AI API requests may incur usage charges.

## Responsible AI and Data Privacy

The project incorporates responsible AI practices:

- AI analysis restricted to supplied business data.
- Explicit safeguards against fabricated information.
- Recognition of missing financial information.
- Separation of gross profit from net profit.
- Private storage of API credentials.
- Demonstration data for portfolio presentation.
- Human review of AI-generated recommendations.

AI-generated recommendations support management decisions and should not replace professional financial judgment.

## Expected Business Benefits

- Improved inventory visibility.
- More consistent food costing.
- Better-informed menu pricing.
- Improved food wastage monitoring.
- Reduced manual reporting effort.
- Faster access to management insights.
- Improved operational record keeping.

These are anticipated business benefits. Long-term commercial impact has not been measured.

## Limitations

- Requires internet connectivity.
- AI reporting depends on API availability and credits.
- Calculation accuracy depends on input data quality.
- Net profit requires additional expense information.
- Some validation scenarios require further testing.
- Production-scale reliability has not been established.
- AI recommendations require human oversight.

## Future Enhancements

- Automated low-stock notifications.
- Sales and demand forecasting.
- Supplier price comparison.
- Duplicate transaction protection.
- Advanced financial analytics.
- Point-of-sale integration.
- Role-based access control.
- Expanded automated testing.
- Mobile-friendly operational dashboard.

## Skills Demonstrated

- Prompt Engineering
- Generative AI Integration
- API Integration
- Workflow Automation
- JavaScript
- Google Apps Script
- Business Process Analysis
- Data Validation
- Business Intelligence
- Financial Calculation Logic
- AI Output Evaluation
- Responsible AI
- Technical Documentation
- GitHub Version Control

## Project Status

Implemented and demonstrated prototype.

Additional controlled testing and production hardening are recommended before deployment in a live commercial restaurant.

## Project Attribution

**Lead Developer and Technical Implementer:** Amaka Blessing Ejibendu  
**Professional Focus:** Prompt Engineering, Generative AI and AI Automation  
**Project Role:** Team Lead and Primary Technical Contributor  
**Parent Project:** SMART AI KITCHEN — Mama's Kitchen  
**Original Capstone Team:** Group 12  
**Programme:** TechCrush Prompt Engineering Capstone  
**Sector:** Food, Restaurant and Catering  
**Country:** Nigeria  
**Year:** 2026  

### Individual Technical Ownership

The primary technical design, development, implementation,
prompt engineering, automation configuration, troubleshooting,
testing and technical documentation of this solution were
carried out by Amaka Blessing Ejibendu.

This project originated within the Group 12 capstone framework
and is presented in my personal professional portfolio to
demonstrate my individual technical contributions and
practical AI implementation skills.

---

**Designed, Implemented and Documented by Amaka Blessing Ejibendu**

*Building practical AI solutions for real-world business challenges.*


### SMART AI KITCHEN

*Applying Prompt Engineering and Artificial Intelligence to practical restaurant operations.*
