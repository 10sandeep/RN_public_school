/**
 * Saves each admission enquiry as a new row in a Google Sheet.
 * Setup steps are in docs/google-sheet-setup.md.
 */
const SECRET = ""; // Optional: same value as ?key=... on the web app URL.
const SHEET_NAME = "Enquiries";
const HEADERS = [
  "Received at",
  "Child",
  "Class",
  "Parent",
  "Mobile",
  "Email",
  "Current school",
  "Question",
];

function doPost(e) {
  if (SECRET && (!e.parameter || e.parameter.key !== SECRET)) {
    return reply({ ok: false, error: "Not allowed" });
  }
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "Bad request" });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }
    sheet.appendRow([
      new Date(data.receivedAt || Date.now()),
      safe(data.child),
      safe(data.className),
      safe(data.parent),
      safe(data.mobile),
      safe(data.email),
      safe(data.currentSchool),
      safe(data.question),
    ]);
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

/** Stops text like =HYPERLINK(...) from running as a formula in the sheet. */
function safe(value) {
  const text = String(value == null ? "" : value);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
