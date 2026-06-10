/**
 * sendOptiverEmail.js — Send the Optiver FutureFocus email to all registrants.
 *
 * Usage:
 *   node sendOptiverEmail.js --test
 *   node sendOptiverEmail.js --dry-run
 *   node sendOptiverEmail.js --send
 */

require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { sendInBatches } = require("../utils/batchSender");

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Optiver FutureFocus Program | The Integral Cup";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const EMAIL_TEXT = `Hi everyone,

Optiver India, Title Sponsor of The Integral Cup, is running their FutureFocus program - a direct introduction to quantitative trading, research, and technology at one of the world’s leading market-making firms.

If you are thinking about the quant space, this is worth your time.

Check out here: https://www.linkedin.com/posts/adnan-syed-y_future-focus-india-activity-7442378116452442112-ZV0t?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAnKznEB8TK9wT__NrJcBbmRkG0fu6CT7jo

Best regards,
Team Integral Cup`;

async function main() {
  const mode = process.argv[2];
  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendOptiverEmail.js [--test|--dry-run|--send]");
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
