/**
 * sendCenterEmails.js — Sends emails to users from center-specific Excel files
 *
 * Usage:
 *   node sendCenterEmails.js --test      Test mode: send first email to test recipient
 *   node sendCenterEmails.js --dry-run   Validate everything, send nothing
 *   node sendCenterEmails.js --send      Send all emails to real recipients
 *
 * Processes 6 Excel files in public/centers/:
 *   iit-bombay.xlsx      → IIT Bombay – Maharashtra (+ venue info)
 *   iit-dhanbad.xlsx     → IIT ISM Dhanbad – Jharkhand
 *   iit-hyderabad.xlsx   → IIT Hyderabad – Telangana
 *   iit-madras.xlsx      → IIT Madras – Tamil Nadu ★
 *   iit-roorkee.xlsx     → IIT Roorkee – Uttarakhand
 *   misc.xlsx            → Uses centre1 from each row
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");

const { loadCenterMap, lookupCenter, normalizeCenterName } = require("../utils/excelLoader");
const { renderAndValidate, loadTemplate } = require("../utils/templateValidator");
const { sendInBatches } = require("../utils/batchSender");

// ─── Config ──────────────────────────────────────────────────────────────────

const CENTERS_XLSX = path.resolve(__dirname, "../public/centers.xlsx");
const TEMPLATE_PATH = path.resolve(__dirname, "../templates/email-template.html");
const BOMBAY_TEMPLATE_PATH = path.resolve(__dirname, "../templates/email-template-bombay.html");

const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/FRWrvO4303G4YGFKY3jh52";

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Integral Cup 2026 – Exam Day Brief";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const SENT_LOG = path.resolve(__dirname, "../logs/center_sent_emails.log");
const SKIPPED_LOG = path.resolve(__dirname, "../logs/center_skipped_emails.log");

// Fixed center mappings for the per-file excels
const FILE_CENTER_MAP = {
  "iit-bombay":    "IIT Bombay – Maharashtra",
  "iit-dhanbad":   "IIT ISM Dhanbad – Jharkhand",
  "iit-hyderabad": "IIT Hyderabad – Telangana",
  "iit-madras":    "IIT Madras – Tamil Nadu ★",
  "iit-roorkee":   "IIT Roorkee – Uttarakhand",
};

// ─── Logger ──────────────────────────────────────────────────────────────────

function initLogs() {
  const header = `timestamp | email | applicationId | center_name | file | reason\n${"─".repeat(100)}\n`;
  fs.writeFileSync(SENT_LOG, `SENT EMAILS LOG (Center Files)\n${header}`, "utf-8");
  fs.writeFileSync(SKIPPED_LOG, `SKIPPED EMAILS LOG (Center Files)\n${header}`, "utf-8");
}

function logSent(email, applicationId, centerName, file) {
  const line = `${new Date().toISOString()} | ${email} | ${applicationId} | ${centerName} | ${file} | OK\n`;
  fs.appendFileSync(SENT_LOG, line, "utf-8");
}

function logSkipped(email, applicationId, centerName, file, reason) {
  const line = `${new Date().toISOString()} | ${email || "N/A"} | ${applicationId || "N/A"} | ${centerName || "N/A"} | ${file} | ${reason}\n`;
  fs.appendFileSync(SKIPPED_LOG, line, "utf-8");
}

// ─── Excel reader ────────────────────────────────────────────────────────────

function loadCenterFile(filePath) {
  const absPath = path.resolve(filePath);
  const wb = XLSX.readFile(absPath);
  const ws = wb.Sheets[wb.SheetNames[0]];
  const raw = XLSX.utils.sheet_to_json(ws);

  return raw.map((row) => ({
    name: (row.fullName || "").toString().trim(),
    email: (row.email || "").toString().trim(),
    applicationId: (row.applicationId || "").toString().trim(),
    centre1: (row.centre1 || "").toString().trim(),
    track1: (row.track1 || "").toString().trim(),
    track2: (row.track2 || "").toString().trim(),
    track3: (row.track3 || "").toString().trim(),
    _rawCentre1: (row.centre1 || "").toString(),
  }));
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const mode = process.argv[2];

  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage:");
    console.log("  node sendCenterEmails.js --test      Send first valid email to test recipient");
    console.log("  node sendCenterEmails.js --dry-run   Validate all data, send nothing");
    console.log("  node sendCenterEmails.js --send      Send all emails to real recipients");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}`);
  console.log(`${"─".repeat(50)}\n`);

  if (!process.env.RESEND_API_KEY) {
    console.error("❌ RESEND_API_KEY not found in environment. Add it to .env");
    process.exit(1);
  }

  initLogs();

  // Load coordinator data
  console.log("📂 Loading centers.xlsx...");
  const centerMap = loadCenterMap(CENTERS_XLSX);
  console.log(`   Loaded ${centerMap.size} centers\n`);

  // Load templates
  console.log("📄 Compiling templates...");
  const standardTemplate = loadTemplate(TEMPLATE_PATH);

  // Create the Bombay template with venue info by reading and injecting venue line
  const bombayTemplateHTML = fs.readFileSync(path.resolve(BOMBAY_TEMPLATE_PATH), "utf-8");
  const bombayTemplate = Handlebars.compile(bombayTemplateHTML);
  console.log("   Standard + Bombay templates compiled\n");

  // Files to process (IIT Bombay is LAST as requested)
  const files = [
    { file: "iit-dhanbad",   fixedCenter: FILE_CENTER_MAP["iit-dhanbad"],   template: standardTemplate },
    { file: "iit-hyderabad", fixedCenter: FILE_CENTER_MAP["iit-hyderabad"], template: standardTemplate },
    { file: "iit-madras",    fixedCenter: FILE_CENTER_MAP["iit-madras"],    template: standardTemplate },
    { file: "iit-roorkee",   fixedCenter: FILE_CENTER_MAP["iit-roorkee"],   template: standardTemplate },
    { file: "misc",          fixedCenter: null,                              template: standardTemplate },
    { file: "iit-bombay",    fixedCenter: FILE_CENTER_MAP["iit-bombay"],    template: bombayTemplate },
  ];

  const allEmailQueue = [];
  let totalSkipped = 0;

  for (const { file, fixedCenter, template } of files) {
    const filePath = path.resolve(__dirname, `../public/centers/${file}.xlsx`);
    console.log(`━━━ Processing ${file}.xlsx ━━━`);

    const users = loadCenterFile(filePath);
    console.log(`   ${users.length} rows`);

    let fileSkipped = 0;
    let fileQueued = 0;

    for (const user of users) {
      // Determine the center name to use
      let centerNameForLookup;
      let displayCenterName;

      if (fixedCenter) {
        // Fixed center for this file
        centerNameForLookup = fixedCenter;
        displayCenterName = fixedCenter;
      } else {
        // misc.xlsx: use the user's centre1
        centerNameForLookup = user._rawCentre1;
        displayCenterName = user.centre1;
      }

      // Look up coordinator data
      const coordData = lookupCenter(centerMap, centerNameForLookup);

      if (!coordData) {
        fileSkipped++;
        totalSkipped++;
        logSkipped(user.email, user.applicationId, displayCenterName, file, `Center not found: "${displayCenterName}"`);
        continue;
      }

      // Build merged data
      const mergedData = {
        name: user.name,
        email: user.email,
        applicationId: user.applicationId,
        center_name: displayCenterName,
        track1: user.track1,
        track2: user.track2,
        track3: user.track3,
        whatsapp_group_link: WHATSAPP_GROUP_LINK,
        coordinator_1_name: coordData.coordinator_1_name,
        coordinator_1_email: coordData.coordinator_1_email,
        coordinator_1_phone: coordData.coordinator_1_phone,
        coordinator_2_name: coordData.coordinator_2_name,
        coordinator_2_email: coordData.coordinator_2_email,
        coordinator_2_phone: coordData.coordinator_2_phone,
      };

      // For IIT Bombay, add venue
      if (file === "iit-bombay") {
        mergedData.venue = "LA202";
      }

      // Render & validate (IIT Bombay requires venue field)
      const extraFields = file === "iit-bombay" ? ["venue"] : [];
      const result = renderAndValidate(template, mergedData, extraFields);

      if (!result.success) {
        fileSkipped++;
        totalSkipped++;
        logSkipped(user.email, user.applicationId, displayCenterName, file, result.reason);
        continue;
      }

      allEmailQueue.push({
        from: EMAIL_FROM,
        to: user.email,
        subject: EMAIL_SUBJECT,
        html: result.html,
        _meta: {
          email: user.email,
          applicationId: user.applicationId,
          centerName: displayCenterName,
          file,
        },
      });
      fileQueued++;
    }

    console.log(`   ✅ Queued: ${fileQueued} | ⚠️  Skipped: ${fileSkipped}\n`);
  }

  console.log(`\n${"═".repeat(50)}`);
  console.log(`TOTAL QUEUED: ${allEmailQueue.length}`);
  console.log(`TOTAL SKIPPED: ${totalSkipped}`);
  console.log(`${"═".repeat(50)}\n`);

  if (allEmailQueue.length === 0) {
    console.log("No emails to send. Exiting.");
    process.exit(0);
  }

  // ─── Sending ───────────────────────────────────────────────────────────────

  if (mode === "--dry-run") {
    console.log("🏁 Dry run complete. No emails were sent.");
    for (const item of allEmailQueue) {
      logSent(item._meta.email, item._meta.applicationId, item._meta.centerName, item._meta.file);
    }
    return;
  }

  if (mode === "--test") {
    const testEmail = { ...allEmailQueue[0] };
    const meta = testEmail._meta;
    testEmail.to = TEST_RECIPIENT;
    delete testEmail._meta;

    console.log(`🧪 TEST: Sending 1 email to ${TEST_RECIPIENT}`);
    console.log(`   Using data from: ${meta.email} (${meta.applicationId}) [${meta.file}]\n`);

    const results = await sendInBatches([testEmail]);
    if (results.sent > 0) {
      logSent(TEST_RECIPIENT, meta.applicationId, meta.centerName, meta.file);
      console.log(`\n✅ Test email sent to ${TEST_RECIPIENT}. Check your inbox!`);
    } else {
      console.log(`\n❌ Test email failed.`);
    }
    return;
  }

  if (mode === "--send") {
    console.log(`⚡ SENDING ${allEmailQueue.length} emails\n`);

    const cleanQueue = allEmailQueue.map(({ _meta, ...rest }) => rest);
    const results = await sendInBatches(cleanQueue);

    for (const item of allEmailQueue) {
      logSent(item._meta.email, item._meta.applicationId, item._meta.centerName, item._meta.file);
    }

    console.log(`\n${"─".repeat(40)} SUMMARY ${"─".repeat(40)}`);
    console.log(`  Sent:    ${results.sent}`);
    console.log(`  Failed:  ${results.failed}`);
    console.log(`  Skipped: ${totalSkipped}`);
    console.log(`  Logs:    ${path.basename(SENT_LOG)}, ${path.basename(SKIPPED_LOG)}`);
    console.log(`${"─".repeat(88)}\n`);
  }
}

main().catch((err) => {
  console.error("💀 Fatal error:", err);
  process.exit(1);
});
