// Google Apps Script that receives website inquiries: saves each one to this Google Sheet and emails the team.
// Setup: open a new Google Sheet > Extensions > Apps Script, paste this file, then
// 1. Project Settings > Script Properties: add SECRET with a long random value.
// 2. Run "testSetup" once from the editor and allow the permissions.
// 3. Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// The web app URL and the secret go into Cloudflare as CONTACT_WEBHOOK_URL and CONTACT_WEBHOOK_SECRET.
const NOTIFY = "info@xenondigitalsolutions.com";
const KEYS = ["fullName", "email", "phone", "company", "service", "budget", "description"];
const HEADINGS = ["Received", "Name", "Email", "Phone", "Company", "Service", "Budget", "Message", "Source", "Email sent"];

function doPost(event) {
  try {
    const data = JSON.parse(event.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || data.secret !== secret) return reply({ ok: false, error: "Wrong or missing secret." });
    return reply(deliver(data));
  } catch (error) {
    console.error(error);
    return reply({ ok: false, error: String(error) });
  }
}

// Saves the row even if the email fails, so no inquiry is lost. Succeeds only when both worked.
function deliver(data) {
  let emailError = "";
  try {
    MailApp.sendEmail({
      to: NOTIFY,
      replyTo: data.email,
      name: "Xenon Website",
      subject: "New website inquiry from " + String(data.fullName).replace(/\s+/g, " "),
      body: KEYS.concat("source").map((key) => key + ": " + (data[key] || "-")).join("\n"),
    });
  } catch (error) {
    console.error(error);
    emailError = String(error);
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADINGS);
  // A leading apostrophe stores a value as plain text (it is not shown), so nothing can run as a formula.
  const text = KEYS.concat("source").map((key) => (data[key] ? "'" + data[key] : ""));
  sheet.appendRow([new Date(), ...text, emailError ? "NO" : "Yes"]);

  if (!emailError && data.source !== "Setup") thank(data.email);

  return emailError ? { ok: false, error: emailError } : { ok: true };
}

// The wording is fixed and repeats nothing the visitor typed, so the form cannot be used to send other text to strangers.
// A failure here is only logged: the inquiry has already reached the team.
function thank(email) {
  try {
    MailApp.sendEmail({
      to: email,
      replyTo: NOTIFY,
      name: "Xenon Digital Solutions",
      subject: "Thank you for contacting Xenon Digital Solutions",
      body: [
        "Hi,",
        "",
        "Thank you for getting in touch. We have received your inquiry and our team will reply to you shortly.",
        "",
        "Xenon Digital Solutions",
        "https://xenondigitalsolutions.com",
      ].join("\n"),
    });
  } catch (error) {
    console.error(error);
  }
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

// Run from the editor: grants the permissions, then adds a test row and sends a test email.
function testSetup() {
  console.log(deliver({ fullName: "Setup test", email: NOTIFY, description: "=1+1 should appear as text.", source: "Setup" }));
}
