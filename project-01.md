## Stock & Margin Intelligence

Inventory management • food production cost | Target users: Storekeeper, chef and owner

### Solution and application process

Google Forms captures standardised stock and recipe entries; Sheets preserves records and calculates reference values. AI interprets exceptions and drafts a decision-ready email. The manager checks stock counts and supplier prices before approving purchases or menu changes.

### Workflow

Google Forms → Google Sheets → AI analysis → email → manager approval

### Representative engineered prompt

Act as SMART AI KITCHEN’s inventory and food-cost analyst. Use only the submitted stock ledger, daily usage, recipe quantities, unit prices, labour, energy, packaging and actual portions. Normalize units; reconcile opening + receipts − usage − waste. Calculate days of cover and flag items below the supplied reorder threshold. Compute batch cost, cost per portion and selling price = cost ÷ (1 − target margin). Return a stock-risk table, cost breakdown, assumptions and a concise manager email. Mark missing or zero denominators as requiring review; never invent prices or authorize purchases.

### Illustrative demonstration input

Rice: 25 kg available, 5 kg/day usage. Batch: ingredients ₦18,000, labour ₦4,000, energy ₦2,000, packaging ₦6,000; 30 portions; target margin 30%.

### Expected output / reference result

Rice cover = 5 days; flag for review. Batch = ₦30,000; portion = ₦1,000; target price = ₦1,428.57 (round up to ₦1,430). Gross margin at rounded price ≈ 30.07%.

### Implementation status and controls

Form-to-Sheets and email workflow reported built; end-to-end email and calculation accuracy require recorded test evidence.

Stock cover = usable stock / average daily usage. Selling price = portion cost / (1 − margin). Do not confuse markup with margin. Include allocated overhead where relevant; gross margin is not net profit.