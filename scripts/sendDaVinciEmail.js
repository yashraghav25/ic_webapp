/**
 * sendDaVinciEmail.js — Send the Da Vinci Derivatives email to all registrants.
 *
 * Usage:
 *   node sendDaVinciEmail.js --test
 *   node sendDaVinciEmail.js --dry-run
 *   node sendDaVinciEmail.js --send
 */

require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { sendInBatches } = require("../utils/batchSender");

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Career Opportunity from Da Vinci Derivatives — Speed Dating: Career Edition";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const EMAIL_TEXT = `Hi everyone,

Da Vinci Derivatives, a Gold Sponsor of The Integral Cup, is hosting Speed Dating: Career Edition — an event for IIT students to speak directly with their colleagues in India and Amsterdam, ask career questions, and learn about life at a top quant trading firm.

Selected students will also be invited to an in-person dinner, along with goodies.

Register here: https://davincitrading.com/career-match/

Spots are limited. If this interests you, apply soon.

Best regards,
Team Integral Cup`;

async function main() {
  const mode = process.argv[2];
  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendDaVinciEmail.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  const prisma = new PrismaClient();
  let registrations;
  let retries = 3;
  while (retries > 0) {
    try {
      registrations = await prisma.registration.findMany({
        select: { email: true },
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

  const allEmails = [...new Set(registrations.map(r => r.email.trim().toLowerCase()).filter(Boolean))];

  console.log(`🗄️  Found ${allEmails.length} unique emails from DB\n`);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const emailQueue = [];
  let skipped = 0;

  for (const email of allEmails) {
    if (!emailRegex.test(email)) {
      console.log(`   ❌ Skipped invalid email: "${email}"`);
      skipped++;
      continue;
    }

    emailQueue.push({
      from: EMAIL_FROM,
      to: email,
      subject: EMAIL_SUBJECT,
      text: EMAIL_TEXT,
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
    console.log("\nPreview of email text:");
    console.log("------------------------");
    console.log(testEmail.text);
    console.log("------------------------\n");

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
