# CRM Configuration and Deployment Guide

**Developer:** Amaka Blessing Ejibendu

**Project:** SMART AI KITCHEN — AI Complaint CRM

## 1. Prerequisites

- Google account.
- Google Sheets spreadsheet.
- Google Apps Script.
- Google Gemini API key.
- Valid manager email address.
- Internet connection and web browser.

## 2. Create the Apps Script Project

1. Visit https://script.google.com.
2. Create a new standalone Apps Script project.
3. Rename the project SMART AI KITCHEN - AI Complaint CRM.
4. Copy the Code.gs file into the script editor.
5. Create an HTML file named Index.
6. Copy the contents of Index.html into the HTML editor.
7. Save both files.

## 3. Configure Database Integration

The CRM can connect to an existing operational spreadsheet
or a newly created Google Spreadsheet.

Copy the Spreadsheet ID from its URL.

For example:

https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit

Copy only the Spreadsheet ID, not the complete URL.

The CRM creates a dedicated Complaints worksheet without
replacing existing operational worksheets.

## 4. Configure Script Properties

Open Apps Script Project Settings and locate Script Properties.

Add the following:

| Property | Value |
|---|---|
| CRM_SHEET_ID | YOUR_SPREADSHEET_ID |
| GEMINI_API_KEY | YOUR_GEMINI_API_KEY |
| GEMINI_MODEL | gemini-3.5-flash-lite |
| MANAGER_EMAIL | YOUR_MANAGER_EMAIL |

Save the properties.

Model availability and API quotas may vary by account.
Use a supported Gemini model if necessary.

## 5. Initialize the Database

1. Open Code.gs.
2. Select setupCRM from the function dropdown.
3. Click Run.
4. Grant the required Google permissions.
5. Review the execution log.

Expected output:

```text
Execution started
CRM database ready
Execution completed
```

Confirm that the Complaints worksheet contains the
automatically generated database column headings.

## 6. Deploy the Web Application

1. Click Deploy.
2. Select New deployment.
3. Select Web app.
4. Enter a deployment description.
5. Set Execute as to Me.
6. Set Who has access to Only myself.
7. Click Deploy.
8. Authorize the application.
9. Copy and open the generated Web app URL.

The tested implementation is an owner-only private
demonstration rather than a public production application.

## 7. Perform Functional Testing

1. Register a fictional customer complaint.
2. Confirm that a unique ticket ID is generated.
3. Verify persistence in Google Sheets.
4. Run AI triage.
5. Review the classification and suggested response.
6. Notify the manager.
7. Verify email delivery and notification timestamp.
8. Change the ticket status to In progress.
9. Enter a resolution note and mark the ticket Resolved.
10. Refresh the application to confirm persistence.

## 8. Troubleshooting

| Issue | Possible Solution |
|---|---|
| Illegal spreadsheet ID | Use only the spreadsheet ID instead of the entire URL. |
| Complaints worksheet not visible | Check all worksheet tabs, including those near the beginning. |
| Headers not generated | Confirm that setupCRM executed successfully. |
| Invalid Gemini model ID | Use the exact supported model ID with hyphens and no spaces. |
| Gemini request failed | Check API key, model availability and usage quota. |
| Email not received | Verify MANAGER_EMAIL, permissions and spam folder. |
| Dashboard does not load | Check deployment URL, access permission and HTML file name. |
| Code updates not reflected | Update the web app deployment to a new version. |
| Complaint cannot be resolved | Provide a resolution note. |

## 9. Security and Privacy

- Never expose API keys in GitHub source files.
- Store credentials in Script Properties.
- Keep the spreadsheet and deployment private.
- Use fictional customer data for public demonstrations.
- Remove personal email addresses from screenshots.
- Review AI-generated responses before customer communication.
- Require management approval for refunds and compensation.

## 10. Official Technical References

- Google Apps Script:
  https://developers.google.com/apps-script

- Google Apps Script Web Apps:
  https://developers.google.com/apps-script/guides/web

- Gemini API:
  https://ai.google.dev/gemini-api/docs

- Google Apps Script MailApp:
  https://developers.google.com/apps-script/reference/mail/mail-app

## Project Attribution

Amaka Blessing Ejibendu

AI Prompt Engineering and Automation Portfolio

TechCrush Capstone Project — Group 12
