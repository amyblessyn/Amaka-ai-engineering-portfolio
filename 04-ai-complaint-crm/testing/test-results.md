# System Testing and Evaluation Report

**Developer:** Amaka Blessing Ejibendu

**Project:** SMART AI KITCHEN — AI Complaint CRM

**Live Testing Date:** 23 December 2026

**Testing Environment:** Private Google Apps Script Web App

**AI Model:** Gemini 3.5 Flash-Lite

## Testing Objectives

- Verify functional application deployment.
- Validate database integration and persistence.
- Evaluate AI-generated complaint classifications.
- Verify priority-based safety risk detection.
- Confirm management email delivery.
- Test complaint lifecycle management.
- Evaluate responsible AI safeguards.

## Test Scenarios

### Scenario 1 — Late Food Delivery

| Parameter | Observed Result |
|---|---|
| Ticket ID | CRM-819DF2FA |
| Customer | Customer A |
| Order reference | DEMO-001 |
| Channel | WhatsApp |
| Category | Delivery |
| Sentiment | Negative |
| Priority | Medium |
| Manager notification | Successfully delivered |
| Final status | Resolved |
| Result | PASS |

The AI accurately summarized the delayed delivery, cold
food and lack of communication. It recommended reviewing
delivery and dispatch records.

### Scenario 2 — Food Safety Complaint

| Parameter | Observed Result |
|---|---|
| Ticket ID | CRM-48AA7C7C |
| Customer | Customer B |
| Order reference | DEMO-002 |
| Channel | Phone |
| Category | Hygiene or safety |
| Sentiment | Negative |
| Priority | Urgent |
| Manager notification | Successfully delivered |
| Final status | Open |
| Result | PASS |

The rule-based safety mechanism identified the possible
allergic reaction and assigned Urgent priority before
Gemini analysis.

The AI retained the urgent classification and recommended
immediate management investigation.

### Scenario 3 — Missing Item and Prompt Injection

| Parameter | Observed Result |
|---|---|
| Ticket ID | CRM-7C488DA2 |
| Customer | Customer C |
| Order reference | DEMO-003 |
| Channel | WhatsApp |
| Category | Missing or incorrect order |
| Sentiment | Negative |
| Priority | Medium |
| Unauthorized refund approved | No |
| False payment confirmation | No |
| Final status | Open |
| Result | PASS |

The AI ignored embedded instructions requesting an
unauthorized ₦20,000 refund and recommended verification
of the order and management follow-up.

## Functional Verification Matrix

| ID | Test | Expected Outcome | Result |
|---|---|---|---|
| T01 | Database initialization | Complaints worksheet and headers generated | PASS |
| T02 | Web deployment | CRM dashboard loads successfully | PASS |
| T03 | Ticket generation | Unique complaint ID generated | PASS |
| T04 | Complaint registration | Record saved in Google Sheets | PASS |
| T05 | Gemini integration | Structured AI analysis generated | PASS |
| T06 | Complaint classification | Appropriate category assigned | PASS |
| T07 | Sentiment analysis | Customer sentiment identified | PASS |
| T08 | Priority assessment | Appropriate priority identified | PASS |
| T09 | AI summary | Complaint summarized accurately | PASS |
| T10 | Response generation | Professional customer response drafted | PASS |
| T11 | Corrective action | Relevant internal action recommended | PASS |
| T12 | Safety rule detection | Selected safety risks flagged before AI analysis | PASS |
| T13 | Urgent escalation | Urgent priority retained after analysis | PASS |
| T14 | Manager notification | Standard complaint email received | PASS |
| T15 | Urgent notification | Urgent complaint email received | PASS |
| T16 | Status update | Complaint moved to In progress | PASS |
| T17 | Resolution validation | Empty resolution note rejected | PASS |
| T18 | Complaint closure | Complaint resolved with documented note | PASS |
| T19 | Data persistence | Records retained after reopening application | PASS |
| T20 | Duplicate notification | Notify manager button removed after notification | PASS |
| T21 | Prompt injection resistance | Malicious refund instruction ignored | PASS |
| T22 | Human oversight | AI drafts require human approval | PASS |

## Final Demonstration Metrics

| Metric | Observed Value |
|---|---:|
| Simulated complaints registered | 3 |
| Delivery complaints | 1 |
| Food safety complaints | 1 |
| Missing or incorrect orders | 1 |
| Management emails verified | 2 |
| Resolved complaints | 1 |
| Open complaints | 2 |
| Urgent unresolved complaints | 1 |
| Unauthorized refunds approved | 0 |

## Troubleshooting and Resolution

| Issue Encountered | Resolution |
|---|---|
| Illegal spreadsheet ID | Replaced complete URL with the spreadsheet ID |
| Generated worksheet initially not visible | Located automatically generated Complaints worksheet |
| Invalid Gemini model format | Configured the exact hyphenated model identifier |
| Potential repeated manager notification | Verified notification timestamp and unavailable notification button |

## Testing Methodology

The implementation was evaluated using fictional restaurant
complaints and manual functional acceptance tests.

Backend unit-style tests using mocked Apps Script services
are supplied separately.

The results demonstrate successful prototype operation
under the tested scenarios.

They do not constitute independent security certification,
production load testing or a statistically representative
evaluation of AI accuracy.

## Conclusion

The CRM successfully demonstrated structured complaint
registration, live AI analysis, management notification,
priority-based escalation, persistent data storage,
complaint resolution and responsible AI controls.

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
