# MarketPulse AI — Testing and Evaluation

## 1. Introduction

This document presents the practical testing, AI output
evaluation, identified limitations and recommended improvements
for the MarketPulse AI application developed by Group 12.

The evaluation focuses on application functionality,
prompt effectiveness, structured output generation,
data integrity and responsible AI implementation.

## 2. Testing Environment

| Component | Configuration |
|---|---|
| Project | SMART AI KITCHEN |
| Application | MarketPulse AI |
| Operating System | Windows |
| Programming Language | Python |
| User Interface | Streamlit |
| Data Processing | Pandas |
| AI Provider | Google Gemini |
| Tested AI Model | gemini-3.5-flash-lite |
| Dataset | Simulated customer feedback |
| Dataset Size | 30 reviews |
| Analysis Mode | Full business intelligence report |
| Testing Method | Manual functional and AI output evaluation |
| Programme | TechCrush Prompt Engineering Capstone |
| Year | 2026 |

## 3. Testing Objectives

- Verify successful application execution.
- Validate Gemini API integration.
- Verify customer feedback processing.
- Evaluate structured AI output generation.
- Assess sentiment classification completeness.
- Evaluate business recommendation relevance.
- Verify marketing calendar completeness.
- Identify unsupported AI-generated claims.
- Verify downloadable report functionality.
- Assess responsible AI safeguards.

## 4. Functional Testing

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| FT01 | Launch Streamlit application | Application loads successfully | Passed |
| FT02 | Connect to Gemini API | AI model generates a response | Passed |
| FT03 | Load default CSV dataset | 30 simulated reviews displayed | Passed |
| FT04 | Upload CSV dataset | Uploaded feedback processed | Passed |
| FT05 | Generate full intelligence report | AI analysis displayed | Passed |
| FT06 | Generate sentiment classifications | All 30 reviews classified | Passed |
| FT07 | Calculate sentiment percentages | Percentages match review counts | Passed |
| FT08 | Display sentiment chart | Distribution visualized | Passed |
| FT09 | Generate business recommendations | Relevant recommendations displayed | Passed |
| FT10 | Generate customer insights | Preferences and issues identified | Passed |
| FT11 | Generate marketing calendar | Seven daily entries displayed | Passed |
| FT12 | Download management report | Markdown report downloaded | Passed |
| FT13 | Download marketing calendar | CSV file downloaded | Passed |
| FT14 | Download classified feedback | CSV file downloaded | Passed |
| FT15 | Identify default simulated data | Simulated dataset label displayed | Passed |
| FT16 | Preserve simulated status after manual upload | Correct data provenance maintained | Needs improvement |
| FT17 | Upload Excel dataset | Excel feedback processed | Not yet tested |
| FT18 | Feedback-only analysis | Feedback analysis generated | Not yet tested |
| FT19 | Marketing-only analysis | Marketing plan generated | Not yet tested |
| FT20 | Invalid or empty dataset | Appropriate validation message | Not yet tested |
| FT21 | Missing API credentials | Appropriate error message | Not yet tested |

## 5. AI Output Evaluation

### 5.1 Sentiment Analysis Results

| Sentiment | Review Count | Percentage |
|---|---:|---:|
| Positive | 16 | 53.3% |
| Neutral | 5 | 16.7% |
| Negative | 9 | 30.0% |
| Total | 30 | 100.0% |

### 5.2 Output Completeness

| Evaluation Metric | Expected | Observed |
|---|---:|---:|
| Customer reviews classified | 30 | 30 |
| Classification completeness | 100% | 100% |
| Marketing calendar days | 7 | 7 |
| Required marketing fields per day | 6 | 6 |
| Populated marketing fields | 42 | 42 |
| Downloadable reports | 3 | 3 |

Classification completeness measures whether all required
reviews received classifications.

It does not establish sentiment classification accuracy.
Formal accuracy measurement requires independently labelled
reference data.

### 5.3 Business Recommendation Evaluation

| Business Area | AI Recommendation | Evidence IDs |
|---|---|---|
| Packaging | Improve takeaway packaging materials | 7, 30 |
| Logistics | Improve delivery coordination | 2, 9 |
| Order Accuracy | Introduce pre-dispatch verification | 14 |
| Food Quality | Conduct kitchen quality audits | 17, 24 |
| Portion Management | Review meal portion guidelines | 4 |

The generated recommendations demonstrate the ability to
transform unstructured customer feedback into actionable
business intelligence.

These recommendations have not been evaluated through
actual restaurant operations.

## 6. Prompt Engineering Evaluation

| Prompt Technique | Purpose | Observed Outcome |
|---|---|---|
| Role prompting | Establish food business analyst identity | Contextually relevant analysis |
| Contextual prompting | Provide business and menu information | Restaurant-focused recommendations |
| Instruction-based prompting | Define analysis requirements | Required outputs generated |
| Structured output prompting | Enforce JSON response format | Structured results successfully processed |
| Constraint-based prompting | Restrict unsupported claims | Partial compliance |
| Evidence-based prompting | Reference customer review IDs | Evidence-linked insights generated |
| Audience adaptation | Use Nigerian audience-friendly language | Contextually relevant marketing drafts |
| Human-in-the-loop design | Require human approval | Review disclaimer displayed |
| Prompt injection safeguards | Treat customer feedback as untrusted data | Designed but not adversarially tested |

## 7. Identified Limitations

### 7.1 Unsupported Marketing Claims

Some generated marketing drafts contained claims that
were not supported by the approved business information.

Examples include:

- Best smoky Jollof rice in town.
- Finest ingredients.
- Number one choice for meals.

Risk:

Misleading promotional communication.

Recommended improvement:

Strengthen factual grounding instructions and introduce
a secondary marketing compliance validation process.

### 7.2 Unapproved Menu References

Some marketing visual concepts referenced fried plantain,
side drinks and special meal combinations that were not
explicitly included in the approved menu.

Risk:

Promotion of potentially unavailable products.

Recommended improvement:

Validate generated menu references against an approved
product list before displaying or publishing marketing drafts.

### 7.3 Dataset Provenance

The application correctly identifies its default dataset
as simulated.

However, manually uploading the same simulated dataset
causes the application to identify it as uploaded data
without preserving its simulated status.

Risk:

Simulated data could be mistaken for real customer feedback.

Recommended improvement:

Introduce an explicit dataset source selector that
distinguishes simulated data from real customer feedback,
independently of the upload method.

### 7.4 Sentiment Classification Ambiguity

Some customer reviews may contain mixed opinions,
suggestions or indirect expressions of dissatisfaction.

Risk:

Different reviewers may assign different sentiment labels.

Recommended improvement:

Create an independently labelled evaluation dataset
and measure classification accuracy, precision, recall
and F1-score.

### 7.5 External AI Dependency

The application depends on Gemini API availability,
internet connectivity, model availability and API limits.

Recommended improvement:

Implement configurable model selection, improved retry
handling and clearer API error reporting.

### 7.6 Report Formatting

The management report includes marketing calendar data
in CSV format within a Markdown document.

Recommended improvement:

Generate a properly formatted Markdown table or
professional PDF management report.

## 8. AI Safety and Responsible Use

| Safety Measure | Implementation Status |
|---|---|
| API key masking | Observed |
| Environment-based credential configuration | Implemented |
| Credential exclusion through .gitignore | Configured |
| Simulated dataset disclosure | Verified for default dataset |
| Structured response validation | Implemented |
| Classification ID validation | Implemented |
| Sentiment label validation | Implemented |
| Human review disclaimer | Observed |
| Automatic marketing publication | Not implemented |
| Prompt injection protection | Prompt-level safeguard; testing pending |
| Food safety escalation instructions | Included in system prompt; testing pending |
| Personal information protection | Included in system prompt; testing pending |
| Marketing claim verification | Requires improvement |

Prompt-level safeguards do not guarantee complete
protection against unsafe or misleading AI outputs.

## 9. Future Evaluation Plan

| Evaluation Area | Proposed Test |
|---|---|
| Classification accuracy | Compare AI labels with human-labelled reviews |
| Prompt injection | Test malicious instructions embedded in reviews |
| Food safety | Test feedback containing food contamination concerns |
| Privacy | Test feedback containing personal information |
| Menu compliance | Test generated content against approved products |
| Marketing claims | Detect unsupported promotional statements |
| Excel compatibility | Upload a valid XLSX dataset |
| Invalid input | Test empty, malformed and oversized datasets |
| Model consistency | Repeat analysis using the same dataset |
| Performance | Measure response time and API usage |
| User acceptance | Conduct testing with restaurant managers |

## 10. Implementation Evidence

### Screenshots

- [Application Interface](screenshots/01-application-interface.png)
- [Sentiment Analysis Dashboard](screenshots/02-sentiment-analysis-dashboard.png)
- [Business Recommendations](screenshots/03-business-recommendations.png)
- [Customer Preferences and Issues](screenshots/04-customer-preferences-and-issues.png)
- [Marketing Calendar](screenshots/05-seven-day-marketing-calendar.png)
- [Review Classifications](screenshots/06-review-classifications.png)
- [Report Download Options](screenshots/07-report-download-options.png)
- [Gemini Model Configuration](screenshots/08-gemini-model-configuration.png)
- [Downloaded Reports](screenshots/09-successfully-downloaded-reports.png)
- [System Architecture](screenshots/10-system-architecture.png)

### Actual AI-Generated Outputs

- [Management Report](sample-outputs/MarketPulse_Report.md)
- [Marketing Calendar](sample-outputs/Marketing_Calendar.csv)
- [Classified Feedback](sample-outputs/Classified_Feedback.csv)

## 11. Final Evaluation

MarketPulse AI successfully demonstrated its core
end-to-end business intelligence workflow using
30 simulated customer reviews.

The application generated structured sentiment
classifications, customer insights, actionable business
recommendations, a seven-day marketing calendar and
three downloadable reports.

The evaluation also identified limitations in marketing
claim compliance, dataset provenance and formal
classification accuracy measurement.

The application is considered a functional,
demonstration-ready AI prototype.

Further testing, stronger output validation and business
user acceptance testing are required before production
deployment.

No actual commercial performance improvements are claimed.

---

SMART AI KITCHEN | MarketPulse AI | Group 12

TechCrush Prompt Engineering Capstone Project, 2026
