/**
 * sendExamLinkEmails.js — Sends exam-link emails to all registered users from NeonDB
 *
 * Usage:
 *   node sendExamLinkEmails.js --test      Send first email to test recipient
 *   node sendExamLinkEmails.js --dry-run   Validate everything, send nothing
 *   node sendExamLinkEmails.js --send      Send all emails to real recipients
 *
 * Data sources:
 *   - NeonDB (Prisma)      → registrations (name, email, applicationId, centre1, tracks)
 *   - login-creds-tic.xlsx → username by applicationId
 *   - centers.xlsx         → coordinator details by center name
 *   - test-link-mail.html  → email template (Handlebars)
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");
const { PrismaClient } = require("@prisma/client");

const { loadCenterMap, lookupCenter } = require("../utils/excelLoader");
const { sendInBatches } = require("../utils/batchSender");

// ─── Config ──────────────────────────────────────────────────────────────────

const CENTERS_XLSX = path.resolve(__dirname, "../public/centers.xlsx");
const LOGIN_CREDS_XLSX = path.resolve(__dirname, "../public/login-creds-tic.xlsx");
const TEMPLATE_PATH = path.resolve(__dirname, "../templates/test-link-mail.html");

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Integral Cup 2026 – Your Exam Link & Login Credentials";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const SENT_LOG = path.resolve(__dirname, "../logs/examlink_sent_emails.log");
const SKIPPED_LOG = path.resolve(__dirname, "../logs/examlink_skipped_emails.log");

// Required Handlebars fields for this template
const REQUIRED_FIELDS = [
  "name",
  "email",
  "applicationId",
  "center_name",
  "track1",
  "track2",
  "track3",
  "username",
  "coordinator_1_name",
  "coordinator_1_email",
  "coordinator_1_phone",
  "coordinator_2_name",
  "coordinator_2_email",
  "coordinator_2_phone",
];

// ─── Logger ──────────────────────────────────────────────────────────────────

function initLogs() {
  const header = `timestamp | email | applicationId | center_name | reason\n${"─".repeat(100)}\n`;
  fs.writeFileSync(SENT_LOG, `SENT EMAILS LOG (Exam Link)\n${header}`, "utf-8");
  fs.writeFileSync(SKIPPED_LOG, `SKIPPED EMAILS LOG (Exam Link)\n${header}`, "utf-8");
}

function logSent(email, applicationId, centerName) {
  const line = `${new Date().toISOString()} | ${email} | ${applicationId} | ${centerName} | OK\n`;
  fs.appendFileSync(SENT_LOG, line, "utf-8");
}

function logSkipped(email, applicationId, centerName, reason) {
  const line = `${new Date().toISOString()} | ${email || "N/A"} | ${applicationId || "N/A"} | ${centerName || "N/A"} | ${reason}\n`;
  fs.appendFileSync(SKIPPED_LOG, line, "utf-8");
}

// ─── Loaders ─────────────────────────────────────────────────────────────────

/**
 * Load login credentials from XLSX → Map<applicationId, username>
 */
function loadLoginCreds(filePath) {
  const absPath = path.resolve(filePath);
  const wb = XLSX.readFile(absPath);
  const ws = wb.Sheets[wb.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(ws);

  const credsMap = new Map();
  for (const row of data) {
    const appId = String(row.applicationId).trim();
    const username = (row.username || "").toString().trim();
    if (appId && username) {
      credsMap.set(appId, username);
    }
  }
  return credsMap;
}

/**
 * Load and compile the Handlebars template.
 */
function loadTemplate(filePath) {
  const absPath = path.resolve(filePath);
  const htmlSource = fs.readFileSync(absPath, "utf-8");
  return Handlebars.compile(htmlSource);
}

/**
 * Validate data completeness and render template.
 */
function renderAndValidate(compiledTemplate, data) {
  // Pre-render: check all required fields
  const missingFields = [];
  for (const field of REQUIRED_FIELDS) {
    const value = data[field];
    if (value === undefined || value === null || String(value).trim() === "") {
      missingFields.push(field);
    }
  }
  if (missingFields.length > 0) {
    return { success: false, html: null, reason: `Missing fields: ${missingFields.join(", ")}` };
  }

  // Render
  const renderedHTML = compiledTemplate(data);

  // Post-render: check for unresolved placeholders or "undefined"
  if (renderedHTML.includes("{{")) {
    return { success: false, html: null, reason: "Rendered HTML contains unresolved '{{' placeholder(s)" };
  }
  if (renderedHTML.includes("undefined")) {
    return { success: false, html: null, reason: "Rendered HTML contains 'undefined' string" };
  }

  return { success: true, html: renderedHTML, reason: null };
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const mode = process.argv[2];

  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage:");
    console.log("  node sendExamLinkEmails.js --test      Send first valid email to test recipient");
    console.log("  node sendExamLinkEmails.js --dry-run   Validate all data, send nothing");
    console.log("  node sendExamLinkEmails.js --send      Send all emails to real recipients");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}`);
  console.log(`${"─".repeat(50)}\n`);

  if (!process.env.RESEND_API_KEY) {
    console.error("❌ RESEND_API_KEY not found in environment. Add it to .env");
    process.exit(1);
  }

  if (!process.env.DATABASE_URL) {
    console.error("❌ DATABASE_URL not found in environment. Add it to .env");
    process.exit(1);
  }

  initLogs();

  // ─── Step 1: Load data sources ───────────────────────────────────────────

  console.log("📂 Loading login credentials...");
  const credsMap = loadLoginCreds(LOGIN_CREDS_XLSX);
  console.log(`   Loaded ${credsMap.size} login credentials`);

  console.log("📂 Loading centers.xlsx...");
  const centerMap = loadCenterMap(CENTERS_XLSX);
  console.log(`   Loaded ${centerMap.size} centers`);

  console.log("📄 Compiling template...");
  const compiledTemplate = loadTemplate(TEMPLATE_PATH);
  console.log("   Template compiled\n");

  // ─── Step 2: Fetch all registrations from DB ─────────────────────────────

  console.log("🗄️  Fetching registrations from NeonDB...");
  const prisma = new PrismaClient();

  let registrations;
  try {
    registrations = await prisma.registration.findMany({
      select: {
        fullName: true,
        email: true,
        applicationId: true,
        centre1: true,
        track1: true,
        track2: true,
        track3: true,
      },
    });
  } finally {
    await prisma.$disconnect();
  }

  console.log(`   Found ${registrations.length} registrations\n`);

  // ─── Step 3: Process each registration ───────────────────────────────────

  const emailQueue = [];
  let skippedCount = 0;

  for (const reg of registrations) {
    const appId = (reg.applicationId || "").trim();
    const email = (reg.email || "").trim();
    const centerRaw = (reg.centre1 || "").trim();

    // Look up username from login creds
    const username = credsMap.get(appId);
    if (!username) {
      skippedCount++;
      logSkipped(email, appId, centerRaw, `Username not found in login-creds for applicationId: ${appId}`);
      continue;
    }

    // Look up coordinator data
    const coordData = lookupCenter(centerMap, reg.centre1 || "");
    if (!coordData) {
      skippedCount++;
      logSkipped(email, appId, centerRaw, `Center not found: "${centerRaw}"`);
      continue;
    }

    // Build merged data
    const mergedData = {
      name: (reg.fullName || "").trim(),
      email: email,
      applicationId: appId,
      center_name: centerRaw,
      track1: (reg.track1 || "").trim(),
      track2: (reg.track2 || "").trim(),
      track3: (reg.track3 || "").trim(),
      username: username,
      coordinator_1_name: coordData.coordinator_1_name,
      coordinator_1_email: coordData.coordinator_1_email,
      coordinator_1_phone: coordData.coordinator_1_phone,
      coordinator_2_name: coordData.coordinator_2_name,
      coordinator_2_email: coordData.coordinator_2_email,
      coordinator_2_phone: coordData.coordinator_2_phone,
    };

    // Render & validate
    const result = renderAndValidate(compiledTemplate, mergedData);
    if (!result.success) {
      skippedCount++;
      logSkipped(email, appId, centerRaw, result.reason);
      continue;
    }

    emailQueue.push({
      from: EMAIL_FROM,
      to: email,
      subject: EMAIL_SUBJECT,
      html: result.html,
      _meta: { email, applicationId: appId, centerName: centerRaw },
    });
  }

  console.log(`✅ Valid emails ready: ${emailQueue.length}`);
  console.log(`⚠️  Skipped: ${skippedCount}`);
  console.log(`   See ${path.basename(SKIPPED_LOG)} for details\n`);

  if (emailQueue.length === 0) {
    console.log("No emails to send. Exiting.");
    process.exit(0);
  }

  // ─── Step 4: Send ────────────────────────────────────────────────────────

  if (mode === "--dry-run") {
    console.log("🏁 Dry run complete. No emails were sent.");
    console.log(`   Would have sent ${emailQueue.length} emails.`);
    for (const item of emailQueue) {
      logSent(item._meta.email, item._meta.applicationId, item._meta.centerName);
    }
    return;
  }

  if (mode === "--test") {
    const testEmail = { ...emailQueue[0] };
    const meta = testEmail._meta;
    testEmail.to = TEST_RECIPIENT;
    delete testEmail._meta;

    console.log(`🧪 TEST: Sending 1 email to ${TEST_RECIPIENT}`);
    console.log(`   Using data from: ${meta.email} (${meta.applicationId})\n`);

    const results = await sendInBatches([testEmail]);
    if (results.sent > 0) {
      logSent(TEST_RECIPIENT, meta.applicationId, meta.centerName);
      console.log(`\n✅ Test email sent to ${TEST_RECIPIENT}. Check your inbox!`);
    } else {
      console.log(`\n❌ Test email failed.`);
    }
    return;
  }

  if (mode === "--send") {
    console.log(`⚡ SENDING ${emailQueue.length} emails\n`);

    const cleanQueue = emailQueue.map(({ _meta, ...rest }) => rest);
    const results = await sendInBatches(cleanQueue);

    for (const item of emailQueue) {
      logSent(item._meta.email, item._meta.applicationId, item._meta.centerName);
    }

    console.log(`\n${"─".repeat(40)} SUMMARY ${"─".repeat(40)}`);
    console.log(`  Total registrations: ${registrations.length}`);
    console.log(`  Sent:    ${results.sent}`);
    console.log(`  Failed:  ${results.failed}`);
    console.log(`  Skipped: ${skippedCount}`);
    console.log(`  Logs:    ${path.basename(SENT_LOG)}, ${path.basename(SKIPPED_LOG)}`);
    console.log(`${"─".repeat(88)}\n`);
  }
}

main().catch((err) => {
  console.error("💀 Fatal error:", err);
  process.exit(1);
});
