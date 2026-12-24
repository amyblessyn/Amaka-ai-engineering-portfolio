# SmartCater AI — Deterministic Calculation Engine

**Developer:** Amaka Blessing Ejibendu

**Project:** SMART AI KITCHEN — Catering Planning and Food Waste Optimization

## Overview

SmartCater AI combines deterministic mathematical
calculations with generative AI.

The calculation engine determines catering requirements
using existing recipe, inventory and costing records.

Gemini interprets these results and generates operational
recommendations rather than calculating financial or
ingredient requirements independently.

## 1. Planned Portion Calculation

Formula:

```text
Planned Portions = CEILING(Guests × (1 + Buffer% / 100))
```

Example:

```text
Guests = 150
Buffer = 5%

Planned Portions = CEILING(150 × 1.05)
                 = 158 portions
```

Rounding upward ensures that fractional reserve
portions are converted to whole meal portions.

## 2. Reserve Portion Calculation

```text
Reserve Portions = Planned Portions - Guests
```

Example:

```text
158 - 150 = 8 reserve portions
```

## 3. Meal Allocation

When two meals are selected, the calculation engine
allocates the total portions according to the selected
percentage.

```text
Second Meal Portions =
ROUND(Total Portions × Second Meal Percentage / 100)

Main Meal Portions =
Total Portions - Second Meal Portions
```

Example:

```text
Total Portions = 158
Main Meal Share = 60%
Second Meal Share = 40%

Chicken Rice = ROUND(158 × 0.40)
             = 63 portions

Jollof Rice = 158 - 63
            = 95 portions
```

## 4. Ingredient Requirement Calculation

```text
Required Ingredient Quantity =
SUM(Recipe Quantity per Portion × Allocated Portions)
```

Ingredients shared by multiple meals are aggregated.

Example:

```text
Rice per portion = 0.15 kg

Required rice = (95 × 0.15) + (63 × 0.15)
              = 23.7 kg
```

## 5. Inventory Shortage Calculation

```text
Additional Purchase Quantity =
MAX(0, Required Quantity - Available Stock)
```

Example:

```text
Required Chicken = 55 kg
Available Chicken = 35 kg

Additional Purchase = MAX(0, 55 - 35)
                    = 20 kg
```

When recorded stock is sufficient, the recommended
additional purchase quantity is zero.

## 6. Ingredient Usage Cost

```text
Ingredient Usage Cost =
Required Ingredient Quantity × Recorded Average Unit Cost
```

The total ingredient usage cost is the sum of all
required ingredient costs.

This includes both existing stock usage and additional
ingredient requirements.

## 7. Purchasing Estimate

```text
Purchasing Estimate =
SUM(Additional Purchase Quantity × Average Unit Cost)
```

Purchasing estimates represent only ingredient shortages.

They are based on recorded average ingredient costs,
not verified current supplier quotations.

## 8. Direct Production Costs

```text
Direct Extras =
SUM(Meal Portions × Direct Extras per Portion)
```

These may include packaging and other defined
direct production expenses.

## 9. Overhead Allocation

```text
Total Overhead =
SUM(Meal Portions × Overhead per Portion)
```

## 10. Total Production Cost

```text
Total Production Cost =
Ingredient Usage Cost + Direct Extras + Overhead
```

The purchasing estimate is not added again because it
already forms part of the full ingredient usage cost.

This prevents double-counting ingredient expenditure.

## 11. Budget Balance Calculation

```text
Budget Balance =
Available Production Budget - Estimated Production Cost
```

A positive balance indicates an estimated budget surplus.

A negative balance indicates an estimated budget shortfall.

The budget balance is not a profit calculation.

## 12. Cost Per Guest

```text
Cost Per Guest =
Estimated Production Cost / Expected Guest Count
```

This includes the cost of planned reserve portions.

## 13. Verified Live Demonstration Results

### Scenario A — Wedding Reception

| Parameter | Observed Result |
|---|---:|
| Expected guests | 150 |
| Buffer percentage | 5% |
| Planned portions | 158 |
| Reserve portions | 8 |
| Jollof rice portions | 95 |
| Chicken rice portions | 63 |
| Ingredient usage cost | NGN 90,011.80 |
| Direct extras | NGN 39,500.00 |
| Overhead | NGN 47,400.00 |
| Total production cost | NGN 176,911.80 |
| Purchasing estimate | NGN 0.00 |
| Available budget | NGN 650,000.00 |
| Budget balance | NGN 473,088.20 |
| Cost per guest | NGN 1,179.41 |

The recorded inventory was sufficient for all
required ingredients.

### Scenario B — Corporate Conference

| Parameter | Observed Result |
|---|---:|
| Expected guests | 500 |
| Buffer percentage | 10% |
| Planned portions | 550 |
| Reserve portions | 50 |
| Jollof rice portions | 275 |
| Chicken rice portions | 275 |
| Ingredient usage cost | NGN 347,246.43 |
| Direct extras | NGN 137,500.00 |
| Overhead | NGN 165,000.00 |
| Total production cost | NGN 649,746.43 |
| Purchasing estimate | NGN 78,117.43 |
| Available budget | NGN 300,000.00 |
| Budget balance | NGN -349,746.43 |
| Cost per guest | NGN 1,299.49 |

## 14. Verified Ingredient Shortages

| Ingredient | Required | Available | Additional Quantity | Estimated Purchase Cost |
|---|---:|---:|---:|---:|
| Chicken | 55 kg | 35 kg | 20 kg | NGN 70,571.43 |
| Oil | 16.5 litres | 13.4 litres | 3.1 litres | NGN 6,820.00 |
| Rice | 82.5 kg | 122 kg | 0 kg | NGN 0.00 |
| Tomatoes | 22 kg | 21.4 kg | 0.6 kg | NGN 726.00 |
| Total | | | | NGN 78,117.43 |

## 15. Numerical Precision and Validation

The calculation engine uses:

- Whole-number portion allocation.
- Ingredient quantity rounding to six decimal places.
- Monetary rounding to two decimal places.
- Non-negative purchasing quantities.
- Numeric input validation.
- Recipe and inventory reference validation.

A minor negative-zero formatting issue observed
during live testing was corrected using:

```javascript
function scQty_(n) {
  return Math.max(0, Math.ceil(n * 1e6 - 1e-7) / 1e6);
}
```

## 16. Hybrid AI Architecture

```mermaid
flowchart LR
    A[Event Inputs] --> B[Deterministic Calculations]
    C[(Operational Database)] --> B
    B --> D[Verified Calculation Snapshot]
    D --> E[Gemini AI Interpretation]
    E --> F[Operational Recommendations]
    F --> G[Human Review]
```

## 17. Calculation Limitations

The calculation engine uses recorded recipe quantities,
average inventory costs and defined overhead settings.

The estimates do not guarantee current supplier prices,
actual guest attendance, stock availability at the event
date or commercial profitability.

Saved plans do not reserve inventory.

All purchasing and operational decisions remain subject
to management verification and approval.

## Conclusion

The separation of deterministic business calculations
from generative AI reduces reliance on AI-generated
arithmetic and supports data-grounded recommendations.

Live testing demonstrated accurate portion allocation,
ingredient aggregation, purchasing shortage detection
and budget variance calculations.

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
