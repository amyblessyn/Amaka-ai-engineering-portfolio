# MarketPulse AI — Customer Feedback Dataset Documentation

## 1. Dataset Overview

| Attribute | Description |
|---|---|
| Project | SMART AI KITCHEN |
| Application | MarketPulse AI |
| Business | Mama's Kitchen |
| Dataset | Customer_Feedback.csv |
| Data Source | Simulated customer feedback |
| Industry | Food, Restaurants and Catering |
| Country | Nigeria |
| Total Records | 30 |
| Total Columns | 2 |
| File Format | CSV |
| Developed By | Group 12 |
| Year | 2026 |

## 2. Dataset Purpose

This dataset was designed to demonstrate the practical application
of artificial intelligence in restaurant customer feedback analysis,
business intelligence and marketing strategy development.

The dataset contains simulated customer reviews representing
realistic situations experienced by food businesses.

It supports the evaluation of:

- Customer sentiment classification.
- Recurring complaint identification.
- Customer preference analysis.
- Operational improvement recommendations.
- Marketing content generation.
- Structured AI output validation.
- Evidence-based business decision support.

## 3. Dataset Structure

| Column | Data Type | Description |
|---|---|---|
| Review_ID | Integer | Unique identifier for each customer review |
| Review | String | Customer feedback describing a dining, ordering or delivery experience |

The original dataset contains sequential review IDs from 1 to 30.

The application generates its own sequential classification IDs
from the selected review text during processing.

## 4. Sample Dataset Records

| Review ID | Customer Feedback |
|---|---|
| 1 | The smoky jollof rice was delicious. |
| 2 | Delivery arrived 40 minutes late. |
| 3 | Chicken was well seasoned. |
| 4 | Portion size was too small. |
| 5 | Excellent customer service. |
| 7 | Packaging leaked into the bag. |
| 9 | Food arrived cold. |
| 14 | My order was missing chicken. |
| 15 | Jollof rice is my favourite. |
| 20 | Waiting time was too long. |
| 26 | The order arrived on time. |
| 27 | I wish there were more vegetarian choices. |
| 30 | The packaging needs improvement. |

## 5. Business Areas Represented

| Business Area | Example Review IDs | Business Relevance |
|---|---|---|
| Food Quality | 1, 3, 11, 17, 24 | Identify food quality strengths and weaknesses |
| Delivery and Logistics | 2, 16, 26 | Evaluate delivery experiences |
| Customer Service | 5, 13, 28 | Assess customer service satisfaction |
| Packaging | 7, 22, 30 | Identify packaging improvement opportunities |
| Pricing | 8 | Understand perceived affordability |
| Order Accuracy | 14, 18 | Identify order fulfillment issues |
| Customer Preferences | 6, 15, 25, 27 | Understand product and menu preferences |
| Portion Management | 4 | Identify portion-related complaints |
| Waiting Time | 20 | Evaluate service efficiency |
| Food Temperature | 9 | Identify food handling and delivery concerns |
| Customer Advocacy | 10 | Identify willingness to recommend the business |

The categories above are illustrative and may overlap.

## 6. Data Quality Assessment

| Quality Indicator | Result |
|---|---|
| Total Records | 30 |
| Unique Review IDs | 30 |
| Duplicate Review IDs | 0 |
| Missing Review Text | 0 |
| Missing Review IDs | 0 |
| Personally Identifiable Information | None observed |
| Dataset Format | CSV |
| Data Classification | Simulated demonstration data |

The dataset does not contain customer names, telephone numbers,
email addresses, payment details or residential addresses.

## 7. Sentiment Classification Framework

MarketPulse AI classifies customer reviews into three categories.

### Positive

Reviews expressing satisfaction, appreciation, preference
or a favorable customer experience.

Example:

"The smoky jollof rice was delicious."

### Neutral

Reviews expressing an ordinary, mixed or relatively
non-emotional customer experience.

Example:

"The menu is adequate."

### Negative

Reviews expressing dissatisfaction, complaints or
unfavorable customer experiences.

Example:

"Delivery arrived 40 minutes late."

Some reviews may be ambiguous and require contextual
interpretation or human review.

## 8. Data Processing Workflow

The application performs the following operations:

1. Load the default CSV dataset or an uploaded CSV or Excel file.
2. Validate the number of feedback records.
3. Allow the user to select the review text column.
4. Remove empty review entries.
5. Assign sequential classification IDs.
6. Construct a structured JSON payload.
7. Submit the payload to Gemini AI with the master system prompt.
8. Validate returned classification IDs and sentiment labels.
9. Calculate sentiment percentages using Python.
10. Display business intelligence and marketing recommendations.
11. Enable downloading of generated reports and classifications.

## 9. Application Input Constraints

| Constraint | Description |
|---|---|
| Supported Formats | CSV and XLSX |
| Minimum Dataset Size | 1 row |
| Maximum Dataset Size | 200 rows |
| Review Text Limit | 4,000 characters per review submitted to Gemini |
| Empty Reviews | Excluded from analysis |
| Sentiment Labels | Positive, Neutral and Negative |
| Classification IDs | Sequential IDs generated by the application |

The original demonstration dataset satisfies the row limit
and contains no missing review entries.

## 10. Expected AI Outputs

The dataset supports generation of:

- Individual customer sentiment classifications.
- Sentiment distribution and percentages.
- Customer feedback summaries.
- Recurring operational issues.
- Customer preferences.
- Evidence-based business recommendations.
- Seven-day marketing content drafts.
- Downloadable management reports.
- Downloadable marketing calendars.
- Downloadable classified feedback.

Actual output quality and completeness will be assessed
during live application testing.

## 11. Business Intelligence Opportunities

### Food Quality

Identify recurring concerns about taste, seasoning,
temperature and food preparation.

### Delivery and Logistics

Identify delivery delays and customer experiences
with delivery personnel.

### Customer Service

Evaluate customer satisfaction and service efficiency.

### Marketing

Use customer preferences to develop relevant marketing
drafts for approved menu items.

### Operational Improvement

Identify opportunities to improve packaging, order accuracy,
portion consistency and waiting times.

## 12. Data Privacy and Responsible AI

The default dataset is simulated and intended for
educational and demonstration purposes.

When using real customer feedback:

- Remove personally identifiable information.
- Obtain appropriate authorization for data processing.
- Avoid uploading confidential business information.
- Treat customer feedback as untrusted data.
- Review AI-generated findings before implementation.
- Escalate food safety concerns to responsible personnel.
- Approve marketing drafts before publication.

Customer reviews are submitted to an external AI service
when the analysis function is used.

## 13. Dataset Limitations

- The dataset contains only 30 simulated reviews.
- It does not represent actual restaurant customer records.
- It contains no transaction dates or verified sales figures.
- It contains no customer demographics.
- It contains no numerical customer satisfaction ratings.
- Customer preferences do not establish actual sales demand.
- No independently verified sentiment labels are included.
- Ambiguous reviews may receive different classifications.
- Business impact cannot be established from simulated data.

## 14. Future Dataset Improvements

- Include larger and more diverse feedback datasets.
- Introduce anonymized real-world customer feedback.
- Include manually verified sentiment labels.
- Add review dates and feedback channels.
- Include Nigerian Pidgin and multilingual reviews.
- Test mixed-sentiment and ambiguous feedback.
- Introduce adversarial reviews to evaluate prompt safeguards.
- Evaluate classification accuracy against human annotations.

## 15. Related Project Files

- [Customer Feedback Dataset](Customer_Feedback.csv)
- [Python Application](app.py)
- [Original System Prompt](SKILL.md)
- [Master Prompt Documentation](marketpulse-master-prompt.md)
- [Python Dependencies](requirements.txt)
- [Project Overview](README.md)

## 16. Conclusion

The MarketPulse AI customer feedback dataset provides a
controlled demonstration environment for evaluating
AI-powered restaurant feedback analysis, business intelligence
and marketing content generation.

The dataset supports practical Prompt Engineering evaluation
while maintaining a clear distinction between simulated
demonstration results and actual business performance.

---

Developed by Group 12 as part of the TechCrush Prompt Engineering
Capstone Project, 2026.

SMART AI KITCHEN | MarketPulse AI
