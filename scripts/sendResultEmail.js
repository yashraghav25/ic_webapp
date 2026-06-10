/**
 * sendResultEmail.js — Send the result announcement email to all participants.
 *
 * Usage:
 *   node sendResultEmail.js --test
 *   node sendResultEmail.js --dry-run
 *   node sendResultEmail.js --send
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const Handlebars = require("handlebars");
const { PrismaClient } = require("@prisma/client");
const { sendInBatches } = require("../utils/batchSender");

const TEMPLATE_PATH = path.resolve(__dirname, "../templates/result-email.html");

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Integral Cup 2026 – Results Released";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

function loadTemplate(filePath) {
  const html = fs.readFileSync(path.resolve(filePath), "utf-8");
  return Handlebars.compile(html);
}

async function main() {
  const mode = process.argv[2];
  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendResultEmail.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  const compiledTemplate = loadTemplate(TEMPLATE_PATH);
  console.log("📄 Template compiled\n");

  const prisma = new PrismaClient();
  let registrations;
  let retries = 3;
  while (retries > 0) {
    try {
      registrations = await prisma.registration.findMany({
        select: { fullName: true, email: true },
      });
      break;
    } catch (e) {
      if (retries === 1) throw e;
      console.log("DB connection failed, retrying in 2s...");
      await new Promise(r => setTimeout(r, 2000));
      retries--;
    }
  }
  await prisma.$disconnect();

  console.log(`🗄️  Found ${registrations.length} registrations\n`);

  const emailQueue = [];
  let skipped = 0;

  for (const reg of registrations) {
    const rawName = (reg.fullName || "").trim();
    // Use first name as the name placeholder
    let firstName = rawName.split(/\s+/)[0] || "";
    if (firstName) {
      // capitalizes first letter
      firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    }
    const email = (reg.email || "").trim();

    if (!email || !firstName) {
      skipped++;
      continue;
    }

    const html = compiledTemplate({
      name: firstName,
    });

    if (html.includes("{{") || html.includes("undefined")) {
        console.log(`   ❌ Skipped ${email}: unresolved placeholders`);
        skipped++;
        continue;
      }

    emailQueue.push({
      from: EMAIL_FROM,
      to: email,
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
