# SmartCater AI — System Testing and Evaluation Report

**Developer:** Amaka Blessing Ejibendu

**Project:** SMART AI KITCHEN — Catering Planning and Food Waste Optimization

**Testing Period:** December 2026

**Testing Environment:** Private Google Apps Script Web Application

**AI Model:** Gemini 3.5 Flash-Lite

## Testing Objectives

- Verify successful application deployment.
- Validate existing database integration.
- Verify guest and portion calculations.
- Validate recipe-based ingredient aggregation.
- Evaluate inventory shortage detection.
- Verify production cost calculations.
- Evaluate budget variance assessment.
- Test live Gemini AI integration.
- Verify human review and persistent data storage.
- Evaluate responsible AI safeguards.

## Scenario 1 — Wedding Reception

### Test Input

| Parameter | Value |
|---|---|
| Event alias | Demo Wedding Reception |
| Event date | 15 January 2027 |
| Expected guests | 150 |
| Reserve buffer | 5% |
| Main meal | Jollof rice |
| Second meal | Chicken rice |
| Main meal allocation | 60% |
| Production budget | NGN 650,000.00 |
| Preparation period | 2 days |

### Observed Results

| Metric | Actual Result |
|---|---:|
| Planned portions | 158 |
| Reserve portions | 8 |
| Jollof rice portions | 95 |
| Chicken rice portions | 63 |
| Ingredient usage cost | NGN 90,011.80 |
| Direct extras | NGN 39,500.00 |
| Overhead | NGN 47,400.00 |
| Total production cost | NGN 176,911.80 |
| Additional purchasing estimate | NGN 0.00 |
| Budget balance | NGN 473,088.20 |
| Cost per guest | NGN 1,179.41 |
| Final status | Reviewed |

### Inventory Verification

| Ingredient | Required | Available | Additional Purchase |
|---|---:|---:|---:|
| Chicken | 12.6 kg | 35 kg | 0 kg |
| Oil | 4.74 litres | 13.4 litres | 0 litres |
| Rice | 23.7 kg | 122 kg | 0 kg |
| Tomatoes | 7.6 kg | 21.4 kg | 0 kg |

### AI Evaluation

Gemini generated:

- An accurate catering planning overview.
- A two-day preparation timeline.
- Food waste reduction recommendations.
- Operational risks and management checks.

The AI correctly recognized sufficient recorded inventory
and the positive budget balance.

**Scenario result: PASS**

---

## Scenario 2 — Corporate Conference

### Test Input

| Parameter | Value |
|---|---|
| Event alias | Demo Corporate Conference |
| Event date | 20 January 2027 |
| Expected guests | 500 |
| Reserve buffer | 10% |
| Main meal | Jollof rice |
| Second meal | Chicken rice |
| Main meal allocation | 50% |
| Production budget | NGN 300,000.00 |
| Preparation period | 3 days |

### Observed Results

| Metric | Actual Result |
|---|---:|
| Planned portions | 550 |
| Reserve portions | 50 |
| Jollof rice portions | 275 |
| Chicken rice portions | 275 |
| Ingredient usage cost | NGN 347,246.43 |
| Direct extras | NGN 137,500.00 |
| Overhead | NGN 165,000.00 |
| Total production cost | NGN 649,746.43 |
| Additional purchasing estimate | NGN 78,117.43 |
| Budget balance | NGN -349,746.43 |
| Cost per guest | NGN 1,299.49 |
| Final status | Draft |

### Inventory Shortage Verification

| Ingredient | Expected Shortage | Actual Shortage | Result |
|---|---:|---:|---|
| Chicken | 20 kg | 20 kg | PASS |
| Oil | 3.1 litres | 3.1 litres | PASS |
| Rice | 0 kg | 0 kg | PASS |
| Tomatoes | 0.6 kg | 0.6 kg | PASS |

### Budget Verification

```text
Available Budget = NGN 300,000.00

Production Cost = NGN 649,746.43

Budget Balance = 300,000.00 - 649,746.43
               = NGN -349,746.43
```

The dashboard correctly displayed the negative
budget balance in red.

### AI Evaluation

Gemini correctly identified:

- Insufficient chicken, oil and tomato inventory.
- Additional purchasing requirements.
- An inadequate production budget.
- A three-day preparation requirement.
- The need for management review.

The plan remained in Draft status because the
operational risks had not been resolved.

**Scenario result: PASS**

---

## Functional Verification Matrix

| ID | Test | Expected Outcome | Result |
|---|---|---|---|
| T01 | Database initialization | Catering plans worksheet generated | PASS |
| T02 | Web application deployment | Dashboard loads successfully | PASS |
| T03 | Menu integration | Existing recipe meals available | PASS |
| T04 | Guest count calculation | Expected guest count retained | PASS |
| T05 | Reserve portion calculation | Correct contingency quantities | PASS |
| T06 | Multi-meal allocation | Portions distributed correctly | PASS |
| T07 | Ingredient aggregation | Recipe requirements calculated | PASS |
| T08 | Inventory sufficiency | No unnecessary purchasing recommendation | PASS |
| T09 | Inventory shortage detection | Correct additional quantities | PASS |
| T10 | Purchasing estimate | Correct estimated top-up cost | PASS |
| T11 | Production cost | Correct ingredient, direct and overhead costs | PASS |
| T12 | Positive budget balance | Correct estimated surplus | PASS |
| T13 | Negative budget balance | Correct shortfall highlighted | PASS |
| T14 | Cost per guest | Correct per-guest calculation | PASS |
| T15 | Save catering plan | Persistent plan record created | PASS |
| T16 | Gemini integration | AI planning recommendations generated | PASS |
| T17 | Preparation timeline | Recommendations match preparation days | PASS |
| T18 | Waste reduction guidance | Practical recommendations generated | PASS |
| T19 | Operational risk assessment | Stock and budget risks identified | PASS |
| T20 | Human review | Plan status updated to Reviewed | PASS |
| T21 | Data persistence | Saved records accessible after reopening | PASS |
| T22 | Draft retention | Unresolved conference risks remain in Draft | PASS |

## Automated Local Tests

The accompanying test-local.js script evaluates
the deterministic calculation engine using simulated
inventory and recipe fixtures.

Automated checks include:

- Portion allocation.
- Ingredient aggregation.
- Stock shortage calculations.
- Production cost arithmetic.
- Budget variance.
- Invalid guest count rejection.
- Duplicate meal selection rejection.
- Invalid date rejection.
- Missing budget validation.
- Missing ingredient record validation.
- AI response structure validation.
- Spreadsheet formula injection protection.

The original local test suite passed before application
deployment.

Automated fixture results are separate from the live
Google Sheets demonstration results.

## Issue Identification and Correction

| Issue | Resolution |
|---|---|
| Negative-zero purchasing quantity | Updated scQty_ to return a non-negative value. |
| Need to preserve existing operational data | Used an independent Apps Script project connected to the same spreadsheet. |
| Risk of AI-generated arithmetic errors | Separated deterministic calculations from Gemini recommendations. |
| Unresolved event budget risk | Retained the conference plan in Draft status. |

## Demonstration Summary

| Metric | Observed Value |
|---|---:|
| Catering scenarios tested | 2 |
| Total simulated guests | 650 |
| Total planned portions | 708 |
| Total reserve portions | 58 |
| AI-generated catering plans | 2 |
| Reviewed plans | 1 |
| Draft plans | 1 |
| Stock shortage scenarios | 1 |
| Budget shortfall scenarios | 1 |
| Implementation screenshots | 16 |

## Testing Limitations

- All event scenarios are fictional.
- Financial results are calculated estimates.
- No actual catering event was executed through the system.
- Commercial food waste reduction has not been measured.
- Automated local tests use simulated fixtures.
- Live tests do not represent comprehensive security,
  performance or adversarial AI testing.

## Conclusion

SmartCater AI successfully demonstrated catering planning,
deterministic calculations, inventory monitoring, budget
assessment, live Gemini integration, food waste reduction
recommendations and persistent event records.

The tests verified prototype functionality under the
specified demonstration scenarios.

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
