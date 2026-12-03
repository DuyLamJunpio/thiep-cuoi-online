/** Run setup() once in the Sheet owner's account, then deploy as Web app. */
const RSVP_SPREADSHEET_ID = "1Qd5rSELk8aAlZcQSMTqvQ_Lb-9sqOCD2Kr8mLBEKxW8";
const RSVP_SHEET_NAME = "RSVP";
const LEGACY_HEADERS = ["Thời gian gửi", "Họ và tên", "Tham dự", "Số người", "Lời nhắn", "Mã phản hồi"];

const EVENT_HEADERS = ["Hưng Yên 12/12 – Số người", "Đà Nẵng 20/12 – Số người"];
const RSVP_HEADERS = LEGACY_HEADERS.concat(EVENT_HEADERS);

function setup() {
  const spreadsheet = SpreadsheetApp.openById(RSVP_SPREADSHEET_ID);
  const properties = PropertiesService.getScriptProperties();
  properties.setProperty("RSVP_SPREADSHEET_ID", spreadsheet.getId());
  let sheet = spreadsheet.getSheetByName(RSVP_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(RSVP_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, RSVP_HEADERS.length).setValues([RSVP_HEADERS]);
    sheet.getRange(1, 1, 1, RSVP_HEADERS.length).setBackground("#eeeeee").setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 165);
    sheet.setColumnWidth(2, 220);
    sheet.setColumnWidth(3, 165);
    sheet.setColumnWidth(4, 95);
    sheet.setColumnWidth(5, 360);
    sheet.setColumnWidth(6, 280);
  }
  if (sheet.getLastColumn() === LEGACY_HEADERS.length) {
    assertHeaders_(sheet, LEGACY_HEADERS);
    sheet.getRange(1, 7, 1, EVENT_HEADERS.length).setValues([EVENT_HEADERS]);
  }
  assertHeaders_(sheet);
  sheet.setColumnWidths(7, 2, 205);
  console.log("Sẵn sàng nhận RSVP: " + spreadsheet.getUrl());
}

// A public health check only: never return names, messages, or a spreadsheet URL.
function doGet() {
  return json_({ ok: true, service: "wedding-rsvp" });
}

function doPost(event) {
  let lock;
  let locked = false;
  try {
    const data = validate_(event && event.parameter ? event.parameter : {});
    const spreadsheetId = PropertiesService.getScriptProperties().getProperty("RSVP_SPREADSHEET_ID");
    if (!spreadsheetId) throw new Error("Run setup() before deploying.");
    lock = LockService.getScriptLock();
    locked = lock.tryLock(15000);
    if (!locked) throw new Error("Busy; retry with the same submissionId.");
    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(RSVP_SHEET_NAME);
    if (!sheet) throw new Error("Missing RSVP tab.");
    assertHeaders_(sheet);

    // Retrying a timed-out submission must not create a second row.
    const lastRow = sheet.getLastRow();
    const match = lastRow > 1 ? sheet.getRange(2, 6, lastRow - 1, 1)
      .createTextFinder(data.submissionId).matchEntireCell(true).findNext() : null;
    if (!match) {
      const row = lastRow + 1;
      const timestamp = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
      const values = [timestamp, safeText_(data.guestName),
        data.attendance === "yes" ? "Có tham dự" : "Không tham dự",
        data.guestCount, safeText_(data.guestMessage), data.submissionId,
        data.ceremonyCount, data.receptionCount];
      sheet.getRange(row, 1, 1, RSVP_HEADERS.length).setNumberFormat("@").setValues([values]);
      sheet.getRange(row, 5).setWrap(true);
      SpreadsheetApp.flush();
    }
    return json_({ ok: true, submissionId: data.submissionId });
  } catch (error) {
    console.error(String(error));
    return json_({ ok: false, error: "SUBMISSION_FAILED" });
  } finally {
    if (locked) lock.releaseLock();
  }
}

function validate_(parameters) {
  const data = {
    submissionId: String(parameters.submissionId || ""),
    guestName: String(parameters.guestName || "").trim(),
    attendance: String(parameters.attendance || ""),
    guestCount: String(parameters.guestCount || ""),
    ceremonyCount: "",
    receptionCount: "",
    guestMessage: String(parameters.guestMessage || "").trim()
  };
  if (!/^[A-Za-z0-9_-]{16,100}$/.test(data.submissionId)) throw new Error("Invalid submission ID.");
  if (!data.guestName || data.guestName.length > 120) throw new Error("Invalid name.");
  const counts = ["0", "1", "2", "3", "4", "5+"];
  if (parameters.ceremonyCount !== undefined || parameters.receptionCount !== undefined) {
    if (!counts.includes(parameters.ceremonyCount) || !counts.includes(parameters.receptionCount)) {
      throw new Error("Both event responses are required.");
    }
    data.ceremonyCount = parameters.ceremonyCount;
    data.receptionCount = parameters.receptionCount;
    data.attendance = data.ceremonyCount === "0" && data.receptionCount === "0" ? "no" : "yes";
    // A single headcount would double-count people attending both events.
    data.guestCount = "";
  } else {
    // Older versions of the invitation did not ask which event guests would attend.
    if (!["yes", "no"].includes(data.attendance)) throw new Error("Invalid attendance.");
    if (data.attendance === "yes" && (!counts.includes(data.guestCount) || data.guestCount === "0")) {
      throw new Error("Invalid guest count.");
    }
    if (data.attendance === "no") data.guestCount = "0";
  }
  if (data.guestMessage.length > 2000) throw new Error("Message is too long.");
  return data;
}

function assertHeaders_(sheet, expected = RSVP_HEADERS) {
  const headers = sheet.getRange(1, 1, 1, expected.length).getValues()[0];
  if (JSON.stringify(headers) !== JSON.stringify(expected)) {
    throw new Error("RSVP headers differ; existing data was left unchanged.");
  }
}

function safeText_(value) {
  // Sheets interprets strings starting with '=' as formulas even via setValues.
  return /^[\s]*[=+@-]/.test(value) ? "'" + value : value;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
