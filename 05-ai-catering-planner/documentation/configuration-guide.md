# SmartCater AI — Configuration and Deployment Guide

**Developer:** Amaka Blessing Ejibendu

**Project:** SMART AI KITCHEN — Catering Planning and Food Waste Optimization

## 1. Prerequisites

- Google account.
- Google Sheets operational database.
- Google Apps Script.
- Gemini API key.
- Supported Gemini model.
- Internet connection and web browser.

## 2. Prepare the Existing Database

The application requires three existing worksheets.

### Inventory

| Required Column |
|---|
| Ingredient |
| Unit |
| Stock |
| Average cost |

### Recipes

| Required Column |
|---|
| Meal |
| Ingredient |
| Quantity per portion |

### Pricing settings

| Required Column |
|---|
| Meal |
| Packaging and other direct cost |
| Overhead per portion |

Worksheet names and column headings must match the
application requirements.

Missing or invalid data should be corrected before
generating a catering plan.

## 3. Create the Apps Script Project

1. Visit https://script.google.com.
2. Create a new standalone Apps Script project.
3. Rename the project SMART AI KITCHEN - SmartCater AI.
4. Paste the contents of Code.gs into the code editor.
5. Create an HTML file named Index.
6. Paste the contents of Index.html into the HTML editor.
7. Save both files.

## 4. Configure Script Properties

Open Project Settings and locate Script Properties.

Add the following configuration values:

| Property | Value |
|---|---|
| CATER_SHEET_ID | YOUR_SPREADSHEET_ID |
| GEMINI_API_KEY | YOUR_GEMINI_API_KEY |
| GEMINI_MODEL | gemini-3.5-flash-lite |

Use only the Spreadsheet ID rather than the entire
Google Sheets URL.

Example spreadsheet URL:

https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit

Gemini model availability and API quotas may vary
depending on the account.

No manager email property is required because automated
email reporting is not included in this implementation.

## 5. Initialize the Catering Database

1. Return to Code.gs.
2. Select setupCatering from the function dropdown.
3. Click Run.
4. Authorize the necessary Google permissions.
5. Review the execution log.

Expected messages:

```text
Execution started
SmartCater database ready
Execution completed
```

The script automatically creates a Catering plans
worksheet if it does not already exist.

Existing operational worksheets are retained.

## 6. Deploy the Web Application

1. Click Deploy.
2. Select New deployment.
3. Select Web app.
4. Enter a deployment description.
5. Set Execute as to Me.
6. Set Who has access to Only myself.
7. Click Deploy.
8. Authorize the required permissions.
9. Copy and open the generated Web app URL.

The tested application is an owner-only private prototype.

## 7. Generate a Catering Plan

1. Enter an event alias.
2. Select the event date.
3. Enter the expected guest count.
4. Enter the reserve portion percentage.
5. Select the main meal.
6. Optionally select a second meal.
7. Enter the main meal allocation percentage.
8. Enter the production budget.
9. Enter the preparation period.
10. Click Calculate plan.
11. Review quantities, costs and purchasing requirements.
12. Click Save plan.
13. Click Generate AI planning guidance.
14. Review the generated recommendations.
15. Mark the plan Reviewed when appropriate.

## 8. Verify Data Persistence

1. Open the Catering plans worksheet.
2. Confirm that the saved event record is present.
3. Close and reopen the web application.
4. Select the event from Saved plans.
5. Verify that the original calculation snapshot,
   AI recommendations and review status are retained.

## 9. Update an Existing Deployment

After modifying the source code:

1. Save the updated code.
2. Click Deploy.
3. Select Manage deployments.
4. Edit the existing deployment.
5. Select New version.
6. Deploy the updated version.
7. Refresh the existing web application URL.

The database setup does not need to be repeated
after ordinary code updates.

## 10. Troubleshooting

| Issue | Recommended Solution |
|---|---|
| Invalid spreadsheet ID | Enter only the spreadsheet identifier. |
| Missing worksheet | Verify required worksheet names. |
| Missing required column | Restore the expected column heading. |
| Missing ingredient record | Verify inventory and recipe consistency. |
| Menu unavailable | Check recipe and pricing settings. |
| Invalid Gemini model | Use the exact supported hyphenated model ID. |
| AI request failure | Verify API credentials, model availability and quota. |
| Saved plan not visible | Check the Catering plans worksheet and refresh the dashboard. |
| Code changes not reflected | Update the existing deployment to a new version. |
| Negative-zero purchasing quantities | Use the corrected scQty_ function in the final source code. |

## 11. Security and Privacy

- Keep API credentials in Script Properties.
- Never upload private credentials to GitHub.
- Keep the live application and spreadsheet private.
- Use fictional catering events for public demonstrations.
- Review all AI-generated operational recommendations.
- Verify current supplier prices and inventory availability.
- Do not treat reviewed plans as automatic authorization
  for purchases, bookings or stock deductions.

## 12. Official Technical References

- Google Apps Script:
  https://developers.google.com/apps-script

- Google Apps Script Web Apps:
  https://developers.google.com/apps-script/guides/web

- HTML Service Communication:
  https://developers.google.com/apps-script/guides/html/communication

- Gemini API:
  https://ai.google.dev/gemini-api/docs

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
