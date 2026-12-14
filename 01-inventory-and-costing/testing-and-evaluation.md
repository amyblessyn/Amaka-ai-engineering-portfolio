# Testing, Validation and Evaluation Report

## SMART AI KITCHEN — Mama's Kitchen

### Project 01: Smart Inventory and Food Costing Automation

**Sector:** Food, Restaurants and Catering — Nigeria

**Programme:** TechCrush Prompt Engineering Capstone

**Group:** 12

**Year:** 2026

---

## 1. Testing Objectives

The testing process was designed to evaluate the
functionality, accuracy, reliability and usability
of the AI-powered restaurant automation system.

The primary objectives were to:

- Validate operational data collection.
- Evaluate automated inventory calculations.
- Assess food production costing.
- Verify selling price recommendations.
- Evaluate business performance indicators.
- Test AI-generated management reports.
- Assess automated email delivery.
- Evaluate transaction validation.
- Identify limitations and improvement opportunities.

## 2. Testing Environment

| Component | Technology |
|---|---|
| Data collection | Google Forms |
| Data storage | Google Sheets |
| Workflow automation | Google Apps Script |
| Artificial intelligence | OpenAI Responses API |
| Report delivery | Gmail / MailApp |
| Version control | GitHub |
| Business data | Demonstration dataset |
| Currency | Nigerian Naira (NGN) |
| Time zone | Africa/Lagos |

## 3. Functional Testing

| Test ID | Test scenario | Expected outcome | Status |
|---|---|---|---|
| TC-01 | Submit operational data | Form accepts transaction details | Demonstrated |
| TC-02 | Record inventory purchase | Inventory records update | Demonstrated |
| TC-03 | Process ingredient usage | Stock quantity decreases | Requires isolated test |
| TC-04 | Record food wastage | Waste cost is calculated | Demonstrated |
| TC-05 | Record meal sales | Revenue and portions update | Demonstrated |
| TC-06 | Calculate recipe costs | Ingredient costs are calculated | Demonstrated |
| TC-07 | Calculate selling prices | Recommended prices are generated | Demonstrated |
| TC-08 | Generate business dashboard | Business KPIs are displayed | Demonstrated |
| TC-09 | Generate AI report | AI produces management analysis | Demonstrated |
| TC-10 | Deliver management email | Report is delivered to configured email | User-confirmed |
| TC-11 | Process invalid transaction | Invalid record is identified | Demonstrated |
| TC-12 | Execute Apps Script | Execution completes successfully | User-confirmed |
| TC-13 | Detect low stock | Reorder warning is displayed | Requires isolated test |
| TC-14 | Handle missing AI credentials | Appropriate error is returned | Not independently tested |
| TC-15 | Generate scheduled daily report | Time-driven trigger executes | Requires trigger verification |

Testing statuses distinguish demonstrated functionality
from scenarios that require additional controlled testing.

## 4. Financial Calculation Validation

The following figures were obtained from the generated
management report using demonstration business data.

| Performance indicator | Reported result |
|---|---:|
| Sales revenue | NGN 32,000 |
| Direct cost of sales | NGN 11,538 |
| Gross profit | NGN 20,462 |
| Gross profit margin | 63.94% |
| Portions sold | 20 |
| Revenue per portion | NGN 1,600 |
| Direct cost per portion | NGN 576.90 |
| Gross profit per portion | NGN 1,023.10 |
| Waste cost | NGN 2,420 |
| Inventory value | NGN 312,342 |
| Reorder items | 0 |
| Rejected records | 1 |

### 4.1 Gross Profit Verification

Formula:

Gross Profit = Sales Revenue - Direct Cost of Sales

Calculation:

NGN 32,000 - NGN 11,538 = NGN 20,462

Result: PASS

### 4.2 Gross Profit Margin Verification

Formula:

Gross Profit Margin = (Gross Profit / Revenue) x 100

Calculation:

(20,462 / 32,000) x 100 = 63.94375%

Rounded result: 63.94%

Result: PASS

### 4.3 Revenue Per Portion Verification

Formula:

Revenue Per Portion = Total Revenue / Portions Sold

Calculation:

32,000 / 20 = NGN 1,600

Result: PASS

### 4.4 Direct Cost Per Portion Verification

Calculation:

11,538 / 20 = NGN 576.90

Result: PASS

### 4.5 Gross Profit Per Portion Verification

Calculation:

20,462 / 20 = NGN 1,023.10

Result: PASS

These checks establish arithmetic consistency between
reported figures. They do not independently establish
the accuracy of every underlying transaction.

## 5. Food Costing and Pricing Validation

The following controlled calculations use the opening
sample inventory prices and recipe quantities.

### Jollof Rice

| Cost component | Amount (NGN) |
|---|---:|
| Rice: 0.15 kg x 1,800 | 270 |
| Tomatoes: 0.08 kg x 1,200 | 96 |
| Oil: 0.03 litre x 2,200 | 66 |
| Total ingredient cost | 432 |
| Direct extras | 250 |
| Allocated overhead | 300 |
| Total production cost | 982 |
| Target margin | 35% |
| Suggested selling price | 1,550 |

Selling price before rounding:

982 / (1 - 0.35) = NGN 1,510.77

Rounded upward to the nearest NGN 50:

NGN 1,550

### Chicken Rice

| Cost component | Amount (NGN) |
|---|---:|
| Rice: 0.15 kg x 1,800 | 270 |
| Chicken: 0.20 kg x 3,500 | 700 |
| Oil: 0.03 litre x 2,200 | 66 |
| Total ingredient cost | 1,036 |
| Direct extras | 250 |
| Allocated overhead | 300 |
| Total production cost | 1,586 |
| Target margin | 35% |
| Suggested selling price | 2,450 |

Selling price before rounding:

1,586 / (1 - 0.35) = NGN 2,440

Rounded upward to the nearest NGN 50:

NGN 2,450

These are calculated reference results for the sample
dataset. Live prices may differ as inventory costs
change through purchase transactions.

## 6. AI Output Evaluation

The AI-generated report was evaluated using the
following qualitative criteria.

| Evaluation criterion | Observation |
|---|---|
| Relevance | Analysis addresses restaurant operations |
| Arithmetic consistency | Selected financial calculations verified |
| Business context | SMART AI KITCHEN context established |
| Data grounding | Visible analysis uses supplied figures |
| Financial interpretation | Gross and net profit distinguished |
| Missing information | Data limitations acknowledged |
| Output readability | Improved after prompt refinement |
| Actionability | Management recommendations requested |
| Hallucination mitigation | Explicit restrictions included in prompt |

Full report compliance and recommendation quality
require review of the complete generated output.

## 7. Iterative Prompt Engineering

### Initial Problem

The original AI prompt generated reports containing
Markdown formatting symbols that reduced readability
when displayed directly in Google Sheets.

### Corrective Action

The prompt was refined to include:

- Explicit business context.
- Plain-text formatting requirements.
- Standardized section headings.
- Individual KPI presentation.
- Numbered management recommendations.
- Nigerian Naira currency formatting.
- Restrictions against fabricated information.
- Clear handling of missing data.

### Observed Result

The latest generated report displayed improved
plain-text formatting without the Markdown symbols
visible in the original report.

Previous reports were preserved to maintain
historical records.

The underlying inventory and financial automation
logic was retained.

[View detailed prompt refinement](inventory-master-prompt.md)

## 8. Error Handling and Transaction Validation

The system includes transaction validation mechanisms
intended to identify incomplete or invalid records.

The demonstration report recorded one rejected
transaction.

The exact reason for rejection requires investigation
of the Validation errors worksheet.

Additional controlled testing is recommended for:

- Missing transaction fields.
- Invalid quantities.
- Insufficient inventory.
- Missing ingredient information.
- Invalid selling prices.
- Missing API credentials.
- API rate limits and quota restrictions.
- Duplicate transaction submissions.

## 9. Responsible AI and Data Privacy

The solution incorporates the following safeguards:

- AI analysis restricted to supplied business figures.
- Explicit instructions against fabricated prices.
- Recognition of unavailable financial information.
- Separation of gross profit from net profit.
- API credentials stored in Script Properties.
- Demonstration data used for portfolio presentation.
- Confidential information excluded from screenshots.
- Human review of AI-generated recommendations.

AI-generated recommendations are intended to support
management decisions rather than replace professional
judgment or financial oversight.

## 10. Implementation Evidence

### Google Forms — Operational Data Collection

![Google Form](screenshots/01-google-form.png)

### Inventory Management

![Inventory Management](screenshots/02-inventory-management.png)

### Automated Food Costing and Menu Pricing

![Menu Pricing](screenshots/03-food-costing-and-menu-pricing.png)

### Business Performance Dashboard

![Dashboard](screenshots/04-business-performance-dashboard.png)

### AI-Generated Management Report

![AI Report](screenshots/05-ai-generated-management-report.png)

### Automated Management Email

![Management Email](screenshots/06-automated-management-email.png)

### Google Apps Script Execution

![Apps Script Execution](screenshots/07-apps-script-execution.png)

## 11. Identified Limitations

- The solution depends on internet connectivity.
- AI reporting depends on API availability and credits.
- Business calculations depend on accurate input data.
- The demonstration dataset is limited in size.
- Net profit requires additional expense information.
- Long-term production reliability has not been measured.
- Some edge cases require further controlled testing.
- AI recommendations require human review.

## 12. Future Improvements

- Automated low-stock email notifications.
- Supplier price comparison.
- Sales and demand forecasting.
- Duplicate transaction protection.
- Advanced financial dashboards.
- Role-based access control.
- Expanded automated test coverage.
- AI report quality monitoring.
- Integration with restaurant point-of-sale systems.

## 13. Overall Evaluation

The prototype demonstrates the practical integration
of data collection, inventory management, financial
calculations, AI-powered analysis and automated
management reporting.

The project also demonstrates iterative prompt
engineering through the identification, correction
and evaluation of an AI output formatting issue.

The solution is suitable for portfolio demonstration
and further development.

Additional controlled testing is required before
deployment in a live commercial restaurant.

---

## Related Project Resources

- [Apps Script Source Code](apps-script.gs)
- [Master Prompt Documentation](inventory-master-prompt.md)
- [Workflow Architecture](workflow-architecture.md)
- [Sample Inventory](sample-inventory.csv)
- [Sample Recipes](sample-recipes.csv)
- [Sample Pricing Settings](sample-pricing-settings.csv)
- [Sample Transactions](sample-transactions.csv)

---

**SMART AI KITCHEN**

TechCrush Prompt Engineering Capstone

Group 12 — 2026
