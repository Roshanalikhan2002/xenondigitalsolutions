// Google Apps Script that receives website inquiries: saves them to a Google Sheet and emails the team.
// Setup: open a new Google Sheet > Extensions > Apps Script, paste this file, then
// Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// Put the web app URL in Cloudflare as the CONTACT_WEBHOOK_URL variable. Keep that URL private.
const NOTIFY = "info@xenondigitalsolutions.com";
const KEYS = ["fullName", "email", "phone", "company", "service", "budget", "description"];

function doPost(event) {
  const data = JSON.parse(event.postData.contents);
  // The leading apostrophe stops a submitted value from running as a spreadsheet formula.
  const values = KEYS.map((key) => String(data[key] || "").replace(/^([=+\-@])/, "'$1"));
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([new Date(), ...values]);
  MailApp.sendEmail({
    to: NOTIFY,
    replyTo: data.email,
    subject: "New website inquiry from " + data.fullName,
    body: KEYS.map((key) => key + ": " + (data[key] || "-")).join("\n"),
  });
  return ContentService.createTextOutput("ok");
}
