/**
 * sendRecruitmentEmail.js — Send recruitment email to participants and centre coordinators
 *
 * Usage:
 *   node sendRecruitmentEmail.js --test
 *   node sendRecruitmentEmail.js --dry-run
 *   node sendRecruitmentEmail.js --send
 */

require("dotenv").config();
const xlsx = require("xlsx");
const fs = require("fs");
const path = require("path");

const EMAIL_FROM = { email: "admin@stemvibe.org", name: "The Integral Cup" };
const EMAIL_SUBJECT = "The Integral Cup 2026 Season 2 Core Team Applications";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const EMAIL_TEXT = `Hi Students,

The Integral Cup is excited to announce that applications are now open for The Integral Cup 2026 Season 2 Core Team.

We are recruiting for the following roles:

Corporate Partnerships Intern
• You would build relationships with companies and organizations to secure partnerships, sponsorships, and collaboration opportunities for The Integral Cup.

Marketing Outreach Intern
• You would identify and connect with influencers, creators, and community leaders to promote The Integral Cup and expand its reach.

Student Outreach Intern
• You would engage with students across colleges to increase awareness, participation, and community involvement in The Integral Cup.

Institution Relations Intern
• You would coordinate with colleges, student clubs, and campus organizations to establish collaborations and drive participation in The Integral Cup.

Social Media & Content Intern
• You would create, manage, and optimize content across The Integral Cup and STEMvibe’s social media platforms to enhance engagement and brand visibility.

We are looking for students who are ambitious, sharp, and ready to contribute to something truly high-impact. Prior experience in the relevant field is a plus. Selection for The Integral Cup Core Team will be conducted through a rigorous selection process, including preliminary shortlisting followed by an interview round.

This is an exclusive opportunity to work behind the scenes of The Integral Cup, STEMvibe’s flagship competition, previously sponsored by leading global firms including Jane Street, Optiver, QRT, Da Vinci, and AlphaGrep.

This season, we are scaling bigger than ever, with a vision to bring together 5,000+ participants from premier institutes across the country. As a Core Team member, you will directly be involved in the conduction of one of India’s most prestigious mathematics competitions. This is a rare chance to build your network, strengthen your profile, gain real execution experience, and be part of something that stands out.

Perks: Interns would be provided a stipend, which would be discussed during the interview. As an additional perk, Core Team members would also be invited to the Grand Finale of The Integral Cup 2026 Season 2 happening in Bangalore.

Application Form: https://forms.gle/QxCZmV2ahqLgmEJj8
Duration: 5 Months (Remote)
Deadline: 7th June, 11:59 PM IST

Best Regards,
The Integral Cup`;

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
    console.log("Usage: node sendRecruitmentEmail.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  if (!process.env.MAIL_SENDER_API_KEY) {
    console.error("❌ MAIL_SENDER_API_KEY not found in environment. Add it to .env");
    process.exit(1);
  }

  let emails = new Set();

  // 1. Read registration_IC_2025.xlsx
  console.log("📂 Reading registration_IC_2025.xlsx...");
  try {
    const regWb = xlsx.readFile(path.resolve(__dirname, "../data/registration_IC_2025.xlsx"));
    const regWs = regWb.Sheets[regWb.SheetNames[0]];
    const regs = xlsx.utils.sheet_to_json(regWs);
    let regsAdded = 0;
    regs.forEach(row => {
      const email = row.Email || row.email || row.EMAIL;
      if (email) {
        emails.add(email.toString().trim());
        regsAdded++;
      }
    });
    console.log(`   Found ~${regsAdded} emails from registration_IC_2025.xlsx.`);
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
