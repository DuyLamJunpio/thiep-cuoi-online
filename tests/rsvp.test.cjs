const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const backendCode = fs.readFileSync(path.join(root, "google-apps-script", "Code.gs"), "utf8");
const clientCode = fs.readFileSync(path.join(root, "rsvp-api.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const headers = ["Thời gian gửi", "Họ và tên", "Tham dự", "Số người", "Lời nhắn", "Mã phản hồi", "Hưng Yên 12/12 – Số người", "Đà Nẵng 20/12 – Số người"];
const valid = { submissionId: "a".repeat(32), guestName: "Nguyễn Văn A", attendance: "yes", guestCount: "2", guestMessage: "Chúc mừng hai bạn!" };

function backend(options = {}) {
  const rows = [headers.slice()];
  let releases = 0;
  let flushes = 0;
  const sheet = {
    getLastRow: () => rows.length,
    getRange(row, col, height = 1, width = 1) {
      return {
        getValues: () => rows.slice(row - 1, row - 1 + height).map((r) => r.slice(col - 1, col - 1 + width)),
        setNumberFormat() { return this; },
        setWrap() { return this; },
        setValues(values) {
          if (options.failWrite) throw new Error("write failed");
          for (let i = 0; i < values.length; i++) rows[row - 1 + i] = values[i];
          return this;
        },
        createTextFinder(value) {
          return { matchEntireCell() { return this; }, findNext: () => rows.slice(row - 1, row - 1 + height).find((r) => r[col - 1] === value) || null };
        }
      };
    }
  };
  const sandbox = {
    console: { error() {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => options.notConfigured ? null : "destination" }) },
    LockService: { getScriptLock: () => ({ tryLock: () => !options.busy, releaseLock() { releases++; } }) },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet }), flush() { flushes++; } },
    Utilities: { formatDate: () => "03/12/2026 10:00:00" },
    ContentService: { MimeType: { JSON: "application/json" }, createTextOutput: (text) => ({ text, setMimeType() { return this; } }) }
  };
  vm.createContext(sandbox);
  vm.runInContext(backendCode, sandbox);
  return { rows, sandbox, post: (data) => JSON.parse(sandbox.doPost({ parameter: data }).text), releases: () => releases, flushes: () => flushes };
}

function client(fetchImpl, url = "https://script.google.com/macros/s/deployment-test/exec") {
  const sandbox = { window: { WEDDING_RSVP_URL: url, setTimeout, clearTimeout }, URLSearchParams, AbortController, fetch: fetchImpl };
  vm.createContext(sandbox);
  vm.runInContext(clientCode, sandbox);
  return sandbox.window.WeddingRsvp;
}

test("backend stores a valid attending reply and acknowledges the same ID", () => {
  const api = backend();
  assert.deepEqual(api.post(valid), { ok: true, submissionId: valid.submissionId });
  assert.equal(api.rows.length, 2);
  assert.deepEqual(Array.from(api.rows[1]), ["03/12/2026 10:00:00", valid.guestName, "Có tham dự", "2", valid.guestMessage, valid.submissionId, "", ""]);
  assert.equal(api.flushes(), 1);
  assert.equal(api.releases(), 1);
});

test("retry after a lost response is acknowledged without a duplicate row", () => {
  const api = backend();
  api.post(valid);
  assert.equal(api.post(valid).ok, true);
  assert.equal(api.rows.length, 2);
  assert.equal(api.flushes(), 1);
  assert.equal(api.releases(), 2);
});

test("declined replies store zero people; 5+ stays 5+", () => {
  const api = backend();
  api.post({ ...valid, attendance: "no", guestCount: "5+" });
  assert.equal(api.rows[1][2], "Không tham dự");
  assert.equal(api.rows[1][3], "0");
  api.post({ ...valid, submissionId: "b".repeat(32), guestCount: "5+" });
  assert.equal(api.rows[2][3], "5+");
});

test("invalid fields do not write rows", () => {
  for (const change of [{ guestName: "  " }, { guestName: "x".repeat(121) }, { attendance: "maybe" }, { guestCount: "" }, { guestCount: "100" }, { guestMessage: "x".repeat(2001) }, { submissionId: "invalid" }]) {
    const api = backend();
    assert.equal(api.post({ ...valid, ...change }).ok, false);
    assert.equal(api.rows.length, 1);
  }
});

test("guest input is stored as text, including formula-looking content", () => {
  const api = backend();
  api.post({ ...valid, guestName: '=IMPORTXML("https://example.com", "//x")', guestMessage: "  +SUM(A1:A2)" });
  assert.ok(api.rows[1][1].startsWith("'="));
  assert.equal(api.rows[1][4], "'+SUM(A1:A2)");
});

test("write failure, missing setup, bad headers and busy lock never acknowledge success", () => {
  for (const options of [{ failWrite: true }, { notConfigured: true }, { busy: true }]) {
    const api = backend(options);
    assert.equal(api.post(valid).ok, false);
    assert.equal(api.rows.length, 1);
    assert.equal(api.releases(), options.failWrite ? 1 : 0);
  }
  const api = backend();
  api.rows[0][0] = "Unrelated table";
  assert.equal(api.post(valid).ok, false);
  assert.equal(api.rows.length, 1);
});

test("public GET exposes no guest data", () => {
  const api = backend();
  api.post(valid);
  assert.deepEqual(JSON.parse(api.sandbox.doGet().text), { ok: true, service: "wedding-rsvp" });
});

test("client sends a readable form POST and requires a matching saved receipt", async () => {
  const api = backend();
  const transport = client(async (url, options) => {
    assert.equal(options.method, "POST");
    assert.equal(options.credentials, "omit");
    assert.equal(options.mode, undefined);
    assert.ok(options.body instanceof URLSearchParams);
    return { ok: true, json: async () => api.post(Object.fromEntries(options.body)) };
  });
  assert.equal((await transport.submit(valid)).ok, true);
  assert.equal(api.rows.length, 2);
});

test("client rejects missing configuration, server errors, bad JSON and mismatched receipts", async () => {
  let requests = 0;
  await assert.rejects(client(() => { requests++; }, "").submit(valid));
  assert.equal(requests, 0);
  for (const response of [
    { ok: false, status: 500 },
    { ok: true, json: async () => ({ ok: false }) },
    { ok: true, json: async () => ({ ok: true, submissionId: "wrong" }) },
    { ok: true, json: async () => { throw new Error("not JSON"); } }
  ]) await assert.rejects(client(async () => response).submit(valid));
  await assert.rejects(client(async () => { throw new Error("offline"); }).submit(valid));
});

test("all inline scripts still parse", () => {
  for (const script of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(script[1]);
});

test("each event records its own count, including single-event attendance and declining both", () => {
  for (const [ceremonyCount, receptionCount] of [["2", "0"], ["0", "3"], ["5+", "2"], ["0", "0"]]) {
    const api = backend();
    const reply = { submissionId: valid.submissionId, guestName: valid.guestName, ceremonyCount, receptionCount };
    assert.equal(api.post(reply).ok, true);
    assert.equal(api.post(reply).ok, true);
    assert.equal(api.rows.length, 2);
    assert.deepEqual(Array.from(api.rows[1].slice(6)), [ceremonyCount, receptionCount]);
    assert.equal(api.rows[1][3], "");
  }
});

test("an incomplete event response cannot fall back to legacy attendance", () => {
  for (const fields of [{ ceremonyCount: "1" }, { receptionCount: "0" }, { ceremonyCount: "0", receptionCount: "" }, { ceremonyCount: "6", receptionCount: "2" }]) {
    const api = backend();
    assert.equal(api.post({ ...valid, ...fields }).ok, false);
    assert.equal(api.rows.length, 1);
  }
});
