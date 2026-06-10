/**
 * sendMerchEmail.js — Send the Merch Claim email to Top 400 participants
 *
 * Reads:
 *   Final_top400.xlsx
 *
 * Usage:
 *   node sendMerchEmail.js --test
 *   node sendMerchEmail.js --dry-run
 *   node sendMerchEmail.js --send
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");
const { sendInBatches } = require("../utils/batchSender");

const FILE_PATH = "../data/Wildcard_complete.xlsx";
const TEMPLATE_PATH = "../templates/integral_cup_round2_merch_v3.html";

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Claim Your Integral Cup Merch | Round 1 Qualifier";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

function loadTemplate(filePath) {
  const html = fs.readFileSync(path.resolve(__dirname, filePath), "utf-8");
  return Handlebars.compile(html);
}

async function main() {
  const mode = process.argv[2];
  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendMerchEmail.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  const compiledTemplate = loadTemplate(TEMPLATE_PATH);
  console.log("📄 Template compiled");

  const wb = XLSX.readFile(path.resolve(__dirname, FILE_PATH));
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rawRows = XLSX.utils.sheet_to_json(ws);
  
  const emailQueue = [];
  let skipped = 0;

  console.log(`🗄️  Found ${rawRows.length} rows in Excel\n`);

  for (const row of rawRows) {
    const rawName = String(row["Name"] || "").trim();
    const rawEmail = String(row["Email ID"] || "").trim().toLowerCase();

    // Strict email validation regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!rawEmail || !emailRegex.test(rawEmail)) {
      console.log(`   ❌ Skipped invalid email: "${rawEmail}"`);
      skipped++;
      continue;
    }

    let firstName = rawName.split(/\s+/)[0] || "";
    if (firstName) {
      firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    }

    const html = compiledTemplate({
      name: firstName || "Participant",
    });

    if (html.includes("{{") || html.includes("undefined")) {
      console.log(`   ❌ Skipped ${rawEmail}: unresolved placeholders`);
      skipped++;
      continue;
    }

    emailQueue.push({
      from: EMAIL_FROM,
      to: rawEmail,
      subject: EMAIL_SUBJECT,
      html: html,
    });
  }

  console.log(`\n━━━ TOTAL: ${emailQueue.length} queued, ${skipped} skipped ━━━\n`);

  if (emailQueue.length === 0) {
    console.log("Nothing to send.");
    return;
  }

  if (mode === "--dry-run") {
    console.log("🏁 Dry run — no emails sent.");
    return;
  }

  if (mode === "--test") {
    console.log(`🧪 Sending test to ${TEST_RECIPIENT}`);
    const testEmail = { ...emailQueue[0], to: TEST_RECIPIENT };
    const results = await sendInBatches([testEmail]);
    console.log(`\n✅ Sent: ${results.sent} | ❌ Failed: ${results.failed}`);
    return;
  }

  if (mode === "--send") {
    console.log(`⚡ Sending ${emailQueue.length} emails\n`);
    const results = await sendInBatches(emailQueue);
    console.log(`\n── SUMMARY ──`);
    console.log(`  Sent:   ${results.sent}`);
    console.log(`  Failed: ${results.failed}`);
  }
}

main().catch(err => { console.error("💀 Fatal:", err); process.exit(1); });
