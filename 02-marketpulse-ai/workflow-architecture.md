# MarketPulse AI — System Architecture and Workflow

## 1. Project Information

- **Project:** SMART AI KITCHEN
- **Application:** MarketPulse AI
- **Business:** Mama's Kitchen
- **Developed by:** Group 12
- **Programme:** TechCrush Prompt Engineering Capstone
- **Industry:** Food, Restaurants and Catering
- **Country:** Nigeria
- **Year:** 2026

## 2. System Architecture Overview

MarketPulse AI is an AI-powered business intelligence application
that transforms unstructured customer feedback into structured
sentiment analysis, operational recommendations and marketing drafts.

The architecture integrates Python, Streamlit, Pandas,
Google Gemini AI and structured prompt engineering.

## 3. System Architecture Diagram

```mermaid
flowchart TD
    A["Restaurant Manager"] --> B["Streamlit User Interface"]

    B --> C["Upload CSV or Excel"]
    B --> D["Default Simulated Dataset"]
    B --> E["Business Name and Approved Menu"]
    B --> F["Select Analysis Mode"]

    C --> G["Python and Pandas"]
    D --> G

    G --> H["Data Cleaning and Input Validation"]
    H --> I["Structured JSON Payload"]

    E --> I
    F --> I

    J["Master System Prompt - SKILL.md"] --> K["Google Gemini AI"]
    I --> K
    L["Private API Configuration"] --> K

    K --> M["Structured JSON Response"]
    M --> N["Classification Output Validation"]

    N --> O{"Valid Classifications?"}

    O -->|No| P["Display Error and Allow Retry"]
    O -->|Yes| Q["Calculate Sentiment Metrics"]

    Q --> R["Sentiment Dashboard"]
    Q --> S["Business Intelligence"]
    Q --> T["Marketing Calendar"]

    R --> U["Downloadable Reports"]
    S --> U
    T --> U

    U --> V["Human Review and Management Decisions"]

    classDef input fill:#DBEAFE,stroke:#2563EB,color:#172554
    classDef data fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef ai fill:#EDE9FE,stroke:#9333EA,color:#3B0764
    classDef validation fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef output fill:#CCFBF1,stroke:#0D9488,color:#134E4A
    classDef error fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D

    class A,B,E,F input
    class C,D,G,H,I data
    class J,K,L,M ai
    class N,O,Q validation
    class R,S,T,U,V output
    class P error
```

## 4. Technology Architecture

| Technology | Architectural Role |
|---|---|
| Python | Core application logic |
| Streamlit | Interactive user interface |
| Pandas | Data preparation and analysis |
| OpenPyXL | Excel file processing |
| Google Gemini API | AI-powered analysis and generation |
| JSON | Structured data exchange |
| Python-Dotenv | Environment configuration |
| Markdown | System prompt and management reports |
| CSV | Feedback datasets and downloadable results |
| GitHub | Source control and project documentation |

## 5. System Components

### 5.1 Presentation Layer

Streamlit provides an interactive interface that allows users to:

- Enter the business name.
- Define approved menu items and offers.
- Upload customer feedback.
- Select the review text column.
- Choose an analysis mode.
- Generate AI-powered analysis.
- View sentiment metrics and charts.
- Download reports and marketing calendars.

### 5.2 Data Input Layer

The application supports two data sources:

1. The default simulated Customer_Feedback.csv dataset.
2. User-uploaded CSV or XLSX feedback files.

The application distinguishes between simulated and
uploaded datasets in its input payload and results interface.

### 5.3 Data Processing Layer

Python and Pandas perform:

- Dataset loading.
- Empty dataset detection.
- Maximum row count validation.
- Review column selection.
- Removal of empty review entries.
- Sequential review ID assignment.
- Review text truncation to 4,000 characters for AI submission.
- Structured JSON payload construction.

The application accepts between 1 and 200 input rows.

### 5.4 Prompt Engineering Layer

The operational master prompt is stored in SKILL.md.

The application loads this file and passes its contents
to Gemini as system instructions.

The prompt defines:

- AI role and business context.
- Sentiment classification rules.
- Evidence-based feedback analysis.
- Marketing content requirements.
- Structured JSON output.
- Privacy and safety safeguards.
- Human approval requirements.
- Restrictions against fabricated business claims.

### 5.5 AI Processing Layer

Google Gemini receives:

- Master system instructions.
- Business name.
- Approved menu and offers.
- Selected analysis mode.
- Dataset classification.
- Customer reviews with sequential IDs.

The AI generates a structured JSON response containing
classifications, summary, insights, recommendations
and a marketing calendar.

The default configured model is gemini-3.5-flash-lite.

This model was successfully used during live application
testing on December 14, 2026, after the previous Gemini
2.5 Flash configuration no longer worked in the test environment.

### 5.6 Output Validation Layer

The application parses the returned JSON and checks that:

- Every submitted review has a classification.
- Classification IDs match the expected sequential IDs.
- No classification IDs are missing or duplicated.
- Sentiment labels are Positive, Neutral or Negative.

Invalid classifications trigger an error message.

Full response schema validation and seven-day calendar
verification are identified as future improvements.

### 5.7 Business Intelligence Layer

The application uses Python to calculate:

- Positive review count.
- Neutral review count.
- Negative review count.
- Sentiment percentages.

The interface displays:

- Sentiment metrics.
- Sentiment distribution chart.
- Management summary.
- Business recommendations.
- Customer preferences and operational issues.
- Individual review classifications.

### 5.8 Marketing Intelligence Layer

The AI is instructed to generate seven-day marketing
drafts for approved menu items.

The marketing calendar contains:

- Day.
- Objective.
- Platform.
- Caption.
- Visual concept.
- Call to action.

Marketing drafts require human review and approval.

The application does not automatically publish content
to WhatsApp, Instagram or other platforms.

### 5.9 Reporting Layer

The application supports three downloadable outputs.

| Output File | Format | Purpose |
|---|---|---|
| MarketPulse_Report.md | Markdown | Management intelligence report |
| Marketing_Calendar.csv | CSV | Marketing content calendar |
| Classified_Feedback.csv | CSV | Individual review classifications |

## 6. End-to-End Operational Workflow

| Stage | Process | Output |
|---|---|---|
| 1 | Manager opens the application | Streamlit interface |
| 2 | Manager uploads or selects feedback | Customer dataset |
| 3 | Manager defines business context | Approved menu and business name |
| 4 | Manager selects analysis mode | Analysis objective |
| 5 | Python validates and prepares data | Cleaned review records |
| 6 | Application loads master prompt | System instructions |
| 7 | Application constructs JSON payload | Structured AI input |
| 8 | Gemini processes the request | Structured JSON response |
| 9 | Python validates classifications | Accepted output or error |
| 10 | Python calculates sentiment metrics | Counts and percentages |
| 11 | Streamlit displays AI insights | Interactive dashboard |
| 12 | Manager downloads reports | Markdown and CSV files |
| 13 | Manager reviews recommendations | Human-approved decisions |

## 7. Analysis Modes

### Full Business Intelligence Report

Combines sentiment analysis, customer insights,
business recommendations and marketing drafts.

### Feedback Analysis

Focuses on customer feedback, sentiment and operational
improvement opportunities.

The marketing calendar may be empty.

### Seven-Day Marketing Plan

Focuses on generating marketing drafts based on
approved menu items and customer feedback.

Review classification remains mandatory.

## 8. Security Architecture

| Security Control | Implementation |
|---|---|
| API Key Management | Environment variables or password input |
| Private Configuration | Local .env file |
| Repository Protection | .gitignore |
| Configuration Template | .env.example |
| Prompt Injection Mitigation | Treat feedback as untrusted data |
| Privacy Safeguards | Prompt prohibits revealing personal information |
| Input Validation | Dataset size and empty review checks |
| Output Validation | Classification ID and sentiment checks |
| Human Oversight | Marketing approval before publication |

API credentials must never be committed to GitHub.

Real customer feedback should be anonymized before
submission to the external AI service.

Prompt-based safeguards reduce risks but do not guarantee
complete security or output accuracy.

## 9. Error Handling

| Potential Error | Application Response |
|---|---|
| Missing API key | Request API key from user |
| Invalid or unreadable dataset | Display file reading error |
| Empty dataset | Stop processing and display error |
| More than 200 rows | Reject dataset |
| No valid reviews | Display error |
| Gemini API failure | Display analysis error |
| Invalid JSON response | Display analysis error |
| Invalid classification IDs | Reject classifications |
| Invalid sentiment labels | Reject classifications |

Additional validation is required for all other response fields.

## 10. Business Benefits

The proposed system is designed to support:

- Faster customer feedback analysis.
- Identification of recurring operational challenges.
- Improved understanding of customer preferences.
- More consistent marketing content preparation.
- Evidence-based management recommendations.
- Reduced manual feedback classification.
- Structured reporting and documentation.

These are intended benefits rather than measured
commercial outcomes.

## 11. Current Implementation Status

| Component | Status |
|---|---|
| Streamlit Interface | Implemented in source code |
| Dataset Processing | Implemented in source code |
| Master Prompt | Implemented |
| Gemini Integration | Implemented in source code |
| Classification Validation | Implemented in source code |
| Sentiment Dashboard | Implemented in source code |
| Marketing Calendar | Implemented in source code |
| Report Downloads | Implemented in source code |
| Live End-to-End Testing | Pending |
| Production Deployment | Not established |
| Automatic Social Media Publishing | Not implemented |

## 12. Future Architecture Improvements

- Full JSON schema validation.
- Automated seven-day calendar validation.
- Stronger prompt injection detection.
- Customer feedback anonymization.
- Secure database integration.
- Historical sentiment trend analysis.
- Improved session state management.
- Automated regression testing.
- Role-based access control.
- API usage monitoring.
- Secure cloud deployment.
- Multilingual feedback analysis.

## 13. Related Project Files

- [Python Application](app.py)
- [Operational System Prompt](SKILL.md)
- [Master Prompt Documentation](marketpulse-master-prompt.md)
- [Customer Feedback Dataset](Customer_Feedback.csv)
- [Dataset Documentation](dataset-documentation.md)
- [Python Dependencies](requirements.txt)
- [Environment Configuration](.env.example)
- [Project Overview](README.md)

## 14. Conclusion

MarketPulse AI demonstrates an integrated approach to
AI-powered customer feedback analysis and marketing intelligence.

The architecture combines structured prompting, data processing,
generative AI integration, automated output validation,
interactive visualization and human oversight.

---

Developed by Group 12 as part of the TechCrush Prompt Engineering
Capstone Project, 2026.

SMART AI KITCHEN | MarketPulse AI
