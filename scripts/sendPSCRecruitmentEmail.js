/**
 * sendPSCRecruitmentEmail.js — Send PSC recruitment email to Registration.csv and registration_IC_2025.xlsx
 *
 * Usage:
 *   node sendPSCRecruitmentEmail.js --test
 *   node sendPSCRecruitmentEmail.js --dry-run
 *   node sendPSCRecruitmentEmail.js --send
 */

require("dotenv").config();
const xlsx = require("xlsx");
const fs = require("fs");
const path = require("path");

const EMAIL_FROM = { email: "admin@stemvibe.org", name: "The Integral Cup" };
const EMAIL_SUBJECT = "Invitation to Apply: Academic PSC for Integral Cup Season 2";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const EMAIL_TEXT = `Dear STEM Community,

We are excited to invite applications for the Academic Operations and Problem Selection Committee (PSC) for Integral Cup Season 2.

Hosted by STEMvibe and supported by leading firms such as Jane Street, QRT, Optiver, Da Vinci and AlphaGrep, the Integral Cup is one of India's premier student mathematics and AI competitions. We are currently recruiting talented individuals to design, verify, and lead our academic tracks.

Available Roles:
- Head of PSC (HoPSC)
- Track Head
- Problem Setter
- Verifier
- Advisor
- Research Partner

Competition Tracks:
- Discrete Mathematics
- Number Theory
- Artificial Intelligence
- Reinforcement Learning

Whether you are a professor, an industry researcher, or a student with a strong competitive background, your expertise can help shape a world-class competition.

Please find the detailed application form here: https://forms.gle/83roijeRKf55HMyC6

Feel free to share this opportunity within your network. We look forward to reviewing your application!
Best regards,
Team STEMvibe`;

// Sleep helper
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function sendMailersendBulk(emailBatch) {
  const payload = emailBatch.map(email => ({
    from: EMAIL_FROM,
    to: [ { email } ],
    subject: EMAIL_SUBJECT,
    text: EMAIL_TEXT
  }));

  const response = await fetch("https://api.mailersend.com/v1/bulk-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      "Authorization": `Bearer ${process.env.MAIL_SENDER_API_KEY}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`MailerSend Bulk API error (${response.status}): ${errText}`);
  }
  return true;
}

async function sendMailersendSingle(email) {
    const payload = {
      from: EMAIL_FROM,
      to: [ { email } ],
      subject: `[TEST] ${EMAIL_SUBJECT}`,
      text: EMAIL_TEXT
    };
  
    const response = await fetch("https://api.mailersend.com/v1/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
        "Authorization": `Bearer ${process.env.MAIL_SENDER_API_KEY}`
      },
      body: JSON.stringify(payload)
    });
  
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`MailerSend API error (${response.status}): ${errText}`);
    }
    return true;
  }

async function main() {
  const mode = process.argv[2];
  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendPSCRecruitmentEmail.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  if (!process.env.MAIL_SENDER_API_KEY) {
    console.error("❌ MAIL_SENDER_API_KEY not found in environment. Add it to .env");
    process.exit(1);
  }

  let emails = new Set();

  // 1. Read Registration.csv
  console.log("📂 Reading Registration.csv...");
  try {
    const regWb = xlsx.readFile(path.resolve(__dirname, "../data/Registration.csv"));
    const regWs = regWb.Sheets[regWb.SheetNames[0]];
    const regs = xlsx.utils.sheet_to_json(regWs);
    let regsAdded = 0;
    regs.forEach(row => {
      const email = row.email || row.Email || row.EMAIL;
      if (email) {
        emails.add(email.toString().trim());
        regsAdded++;
      }
    });
    console.log(`   Found ~${regsAdded} emails from Registration.csv.`);
  } catch (err) {
    console.log("⚠️ Could not read Registration.csv:", err.message);
  }

  // 2. Read registration_IC_2025.xlsx
  console.log("📂 Reading registration_IC_2025.xlsx...");
  try {
    const regWb2 = xlsx.readFile(path.resolve(__dirname, "../data/registration_IC_2025.xlsx"));
    const regWs2 = regWb2.Sheets[regWb2.SheetNames[0]];
    const regs2 = xlsx.utils.sheet_to_json(regWs2);
    let regsAdded2 = 0;
    regs2.forEach(row => {
      const email = row.Email || row.email || row.EMAIL;
      if (email) {
        emails.add(email.toString().trim());
        regsAdded2++;
      }
    });
    console.log(`   Found ~${regsAdded2} emails from registration_IC_2025.xlsx.`);
  } catch (err) {
    console.log("⚠️ Could not read registration_IC_2025.xlsx:", err.message);
  }

  let validEmails = Array.from(emails).filter(e => e && e.includes("@"));
  
  const skipArgIndex = process.argv.indexOf("--skip");
  if (skipArgIndex !== -1 && process.argv[skipArgIndex + 1]) {
    const skipCount = parseInt(process.argv[skipArgIndex + 1], 10);
    validEmails = validEmails.slice(skipCount);
    console.log(`\n⏭️  Skipping the first ${skipCount} emails...`);
  }

  console.log(`\n🗄️  Total unique valid emails to process: ${validEmails.length}\n`);

  if (mode === "--dry-run") {
    console.log(`🏁 Dry run — would send ${validEmails.length} emails.`);
    return;
  }

  if (mode === "--test") {
    console.log(`🧪 Sending test email to ${TEST_RECIPIENT}`);
    try {
      await sendMailersendSingle(TEST_RECIPIENT);
      console.log(`\n✅ Sent successfully!`);
    } catch (err) {
      console.error(`\n❌ Failed:`, err.message);
    }
    return;
  }

  if (mode === "--send") {
    console.log(`⚡ Sending ${validEmails.length} emails in batches...`);
    const BATCH_SIZE = 100;
    let sentCount = 0;
    let failCount = 0;

    for (let i = 0; i < validEmails.length; i += BATCH_SIZE) {
      const batch = validEmails.slice(i, i + BATCH_SIZE);
      const batchNum = Math.floor(i / BATCH_SIZE) + 1;
      const totalBatches = Math.ceil(validEmails.length / BATCH_SIZE);
      
      console.log(`   Sending batch ${batchNum}/${totalBatches} (${batch.length} emails)...`);
      try {
        await sendMailersendBulk(batch);
        sentCount += batch.length;
        console.log(`   ✅ Batch ${batchNum} sent`);
      } catch (err) {
        console.error(`   ❌ Batch ${batchNum} failed:`, err.message);
        failCount += batch.length;
      }
      
      // Delay to avoid rate limiting (max 15 requests/min => 1 req / 4s)
      if (batchNum < totalBatches) {
        await sleep(4500);
      }
    }

    console.log(`\n── SUMMARY ──`);
    console.log(`  Total Sent:   ${sentCount}`);
    console.log(`  Total Failed: ${failCount}`);
  }
}

main().catch(err => { console.error("💀 Fatal:", err); process.exit(1); });
