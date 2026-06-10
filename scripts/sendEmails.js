/**
 * sendEmails.js — Production-safe bulk email sender
 *
 * Usage:
 *   TEST MODE (sends first email only, to your verification address):
 *     node sendEmails.js --test
 *
 *   DRY RUN (validates everything, sends nothing):
 *     node sendEmails.js --dry-run
 *
 *   PRODUCTION (sends all emails to real recipients):
 *     node sendEmails.js --send
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");

const { loadRegistrations, loadCenterMap, lookupCenter } = require("../utils/excelLoader");
const { loadTemplate, renderAndValidate } = require("../utils/templateValidator");
const { sendInBatches } = require("../utils/batchSender");

// ─── Config ──────────────────────────────────────────────────────────────────

const REGISTRATIONS_PATH = path.resolve(__dirname, "../public/registrations.xlsx");
const CENTERS_PATH = path.resolve(__dirname, "../public/centers.xlsx");
const TEMPLATE_PATH = path.resolve(__dirname, "../templates/email-template.html");

const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/FRWrvO4303G4YGFKY3jh52";

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Integral Cup 2026 – Exam Day Brief";

// For --test mode: first email goes here instead of the real user
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const SENT_LOG = path.resolve(__dirname, "../logs/sent_emails.log");
const SKIPPED_LOG = path.resolve(__dirname, "../logs/skipped_emails.log");

// ─── Logger ──────────────────────────────────────────────────────────────────

function initLogs() {
  const header = `timestamp | email | applicationId | center_name | reason\n${"─".repeat(90)}\n`;
  fs.writeFileSync(SENT_LOG, `SENT EMAILS LOG\n${header}`, "utf-8");
  fs.writeFileSync(SKIPPED_LOG, `SKIPPED EMAILS LOG\n${header}`, "utf-8");
}

function logSent(email, applicationId, centerName) {
  const line = `${new Date().toISOString()} | ${email} | ${applicationId} | ${centerName} | OK\n`;
  fs.appendFileSync(SENT_LOG, line, "utf-8");
}

function logSkipped(email, applicationId, centerName, reason) {
  const line = `${new Date().toISOString()} | ${email || "N/A"} | ${applicationId || "N/A"} | ${centerName || "N/A"} | ${reason}\n`;
  fs.appendFileSync(SKIPPED_LOG, line, "utf-8");
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const mode = process.argv[2];

  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage:");
    console.log("  node sendEmails.js --test      Send first valid email to test recipient");
    console.log("  node sendEmails.js --dry-run   Validate all data, send nothing");
    console.log("  node sendEmails.js --send      Send all emails to real recipients");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}`);
  console.log(`─────────────────────────────────────────────────\n`);

  // Validate API key
  if (!process.env.RESEND_API_KEY) {
    console.error("❌ RESEND_API_KEY not found in environment. Add it to .env");
    process.exit(1);
  }

  // Initialize log files
  initLogs();

  // ─── Step 1: Load data ───────────────────────────────────────────────────

  console.log("📂 Loading registrations...");
  const users = loadRegistrations(REGISTRATIONS_PATH);
  console.log(`   Loaded ${users.length} registrations`);

  console.log("📂 Loading centers...");
  const centerMap = loadCenterMap(CENTERS_PATH);
  console.log(`   Loaded ${centerMap.size} centers`);

  // ─── Step 2: Compile template ────────────────────────────────────────────

  console.log("📄 Compiling email template...");
  const compiledTemplate = loadTemplate(TEMPLATE_PATH);
  console.log("   Template compiled successfully\n");

  // ─── Step 3: Process each user ───────────────────────────────────────────

  const emailQueue = [];  // successfully validated emails
  let skippedCount = 0;

  for (let i = 0; i < users.length; i++) {
    const user = users[i];

    // 3a. Look up center
    const centerData = lookupCenter(centerMap, user._rawCentre1);

    if (!centerData) {
      skippedCount++;
      logSkipped(user.email, user.applicationId, user.center_name, `Center not found: "${user.center_name}"`);
      continue;
    }

    // 3b. Merge user data + coordinator data + static fields
    const mergedData = {
      name: user.name,
      email: user.email,
      applicationId: user.applicationId,
      center_name: user.center_name,
      track1: user.track1,
      track2: user.track2,
      track3: user.track3,
      whatsapp_group_link: WHATSAPP_GROUP_LINK,
      coordinator_1_name: centerData.coordinator_1_name,
      coordinator_1_email: centerData.coordinator_1_email,
      coordinator_1_phone: centerData.coordinator_1_phone,
      coordinator_2_name: centerData.coordinator_2_name,
      coordinator_2_email: centerData.coordinator_2_email,
      coordinator_2_phone: centerData.coordinator_2_phone,
    };

    // 3c. Render template & validate
    const result = renderAndValidate(compiledTemplate, mergedData);

    if (!result.success) {
      skippedCount++;
      logSkipped(user.email, user.applicationId, user.center_name, result.reason);
      continue;
    }

    // 3d. Build email object
    emailQueue.push({
      from: EMAIL_FROM,
      to: user.email,
      subject: EMAIL_SUBJECT,
      html: result.html,
      // Metadata for logging
      _meta: {
        email: user.email,
        applicationId: user.applicationId,
        centerName: user.center_name,
      },
    });
  }

  console.log(`✅ Valid emails ready to send: ${emailQueue.length}`);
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

    // Log all as "would-be-sent"
    for (const item of emailQueue) {
      logSent(item._meta.email, item._meta.applicationId, item._meta.centerName);
    }
    return;
  }

  if (mode === "--test") {
    // Send ONLY the first valid email to the test recipient
    const testEmail = emailQueue[0];
    testEmail.to = TEST_RECIPIENT;

    console.log(`🧪 TEST MODE: Sending 1 email to ${TEST_RECIPIENT}`);
    console.log(`   Using data from: ${testEmail._meta.email} (${testEmail._meta.applicationId})\n`);

    // Clean metadata before sending
    const { _meta, ...cleanEmail } = testEmail;

    const { sendInBatches } = require("../utils/batchSender");
    const results = await sendInBatches([cleanEmail]);

    if (results.sent > 0) {
      logSent(TEST_RECIPIENT, _meta.applicationId, _meta.centerName);
      console.log(`\n✅ Test email sent to ${TEST_RECIPIENT}. Check your inbox!`);
    } else {
      console.log(`\n❌ Test email failed. Check errors above.`);
    }
    return;
  }

  if (mode === "--send") {
    console.log(`⚡ PRODUCTION MODE: Sending ${emailQueue.length} emails\n`);

    // Strip internal metadata before sending
    const cleanQueue = emailQueue.map(({ _meta, ...rest }) => rest);

    const results = await sendInBatches(cleanQueue);

    // Log sent emails
    for (const item of emailQueue) {
      logSent(item._meta.email, item._meta.applicationId, item._meta.centerName);
    }

    console.log(`\n──────────────── SUMMARY ────────────────`);
    console.log(`  Total processed: ${users.length}`);
    console.log(`  Sent:     ${results.sent}`);
    console.log(`  Failed:   ${results.failed}`);
    console.log(`  Skipped:  ${skippedCount}`);
    console.log(`  Logs:     ${path.basename(SENT_LOG)}, ${path.basename(SKIPPED_LOG)}`);
    console.log(`─────────────────────────────────────────\n`);
  }
}

main().catch((err) => {
  console.error("💀 Fatal error:", err);
  process.exit(1);
});
