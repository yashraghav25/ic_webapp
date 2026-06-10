/**
 * sendSponsorEmails.js
 *
 * Reads Master_Contact_List_IntegralCup.xlsx for Email Address and Name.
 * Sends the Integral Cup sponsorship email using Resend with Handlebars.
 *
 * Usage:
 *   node sendSponsorEmails.js --dry-run
 *   node sendSponsorEmails.js --test
 *   node sendSponsorEmails.js --send
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");
const { sendInBatches } = require("../utils/batchSender");

const EXCEL_PATH = path.join(__dirname, "../data/Master_Contact_List_IntegralCup.xlsx");
const EMAIL_FROM = "Piyush Kumar <contact@stemvibe.org>";
const EMAIL_SUBJECT = "Partnering with The Integral Cup - India's National Math Championship";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const EMAIL_HTML_TEMPLATE = `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="margin:0; padding:0; background-color:#0F0F0F;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0F0F0F;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" border="0"
  style="width:600px; max-width:600px; font-family:Arial, Helvetica, sans-serif; background-color:#0F0F0F; border:1px solid #404040;">

<tr>
<td align="center" style="background-color:#151515; padding:28px 20px;">
<img src="https://res.cloudinary.com/djixasaff/image/upload/v1770312817/integral-cup-header-mail_g9phal.png"
  alt="The Integral Cup" width="520"
  style="width:100%; max-width:520px; height:auto; display:block; border:0;">
</td>
</tr>

<tr>
<td style="padding:30px 24px;">

<p style="margin:0; font-size:15px; line-height:22px; color:#FFFFFF;">
Hi {{firstName}},
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
I'm Piyush, Founder of STEMvibe and creator of The Integral Cup - India's national undergraduate mathematics championship, now in its second year.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
In 2025, our inaugural edition drew 3,112 participants across 20 IITs. Optiver came on as Title Sponsor, with QRT and Jane Street as co-sponsors. In 2026 Season 1, the competition scaled to 2,300+ participants across 26 dedicated centers in 15+ cities - with Optiver continuing as Title Sponsor, Da Vinci Derivatives as Gold Sponsor, and QRT and Alphagrep joining as partners.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
The participant profile: 66% IIT, 58.6% citing quant finance or trading as their primary career interest, and 67% in their 1st or 2nd year - a 2-3 year runway before placement season.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Season 2 launches August 2026 with four new advanced tracks: Discrete Mathematics, Number Theory, AI & Computational Mathematics, and Topology. Sponsorship gives your team direct access to shortlisted finalists before anyone else does.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Full sponsorship details here: <br>
<a href="https://drive.google.com/file/d/17LpTGhvSjYu2sZiBBFVxFvkZ78776R98/view?usp=sharing" style="color:#F33F3F; text-decoration:none; font-weight:bold;">Sponsorship Deck →</a>
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Happy to get on a 20-minute call if this is relevant to your hiring pipeline.
</p>

<p style="margin:24px 0 0 0; font-size:14px; line-height:20px; color:#FFFFFF;">
Regards,<br>
<b>Piyush Kumar</b><br>
Founder, STEMvibe | Creator, The Integral Cup<br>
+91 93154 19948<br>
<a href="mailto:contact@stemvibe.org" style="color:#BDBDBD; text-decoration:none;">contact@stemvibe.org</a> | <a href="https://theintegralcup.in" style="color:#BDBDBD; text-decoration:none;">theintegralcup.in</a>
</p>

</td>
</tr>

</table>
</td></tr></table>
</body>
</html>`;

const compiledTemplate = Handlebars.compile(EMAIL_HTML_TEMPLATE);

async function main() {
  const mode = process.argv[2];
  if (!["--dry-run", "--test", "--send"].includes(mode)) {
    console.log("Usage: node sendSponsorEmails.js [--dry-run|--test|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  if (!fs.existsSync(EXCEL_PATH)) {
    console.error(`❌ Cannot find ${EXCEL_PATH}`);
    process.exit(1);
  }

  const wb = XLSX.readFile(EXCEL_PATH);
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rawRows = XLSX.utils.sheet_to_json(ws);
  console.log(`🗄️  Found ${rawRows.length} rows in Excel.\n`);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const emailQueue = [];
  let skipped = 0;

  for (const row of rawRows) {
    const rawEmail = String(row["Email Address"] || "").trim();
    const rawName = String(row["Name"] || "").trim();

    if (!rawEmail || !rawName) {
      skipped++;
      continue;
    }

    if (!emailRegex.test(rawEmail)) {
      console.log(`   ❌ [BAD EMAIL] "${rawName}" → "${rawEmail}"`);
      skipped++;
      continue;
    }

    let firstName = rawName.split(" ")[0];
    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

    const rendered = compiledTemplate({ firstName });
    if (rendered.includes("{{") || !firstName) {
      console.log(`   ❌ [UNFILLED PLACEHOLDER] "${rawName}" — skipped`);
      skipped++;
      continue;
    }

    emailQueue.push({
      from: EMAIL_FROM,
      to: rawEmail,
      subject: EMAIL_SUBJECT,
      html: rendered,
    });
  }

  console.log(`\n${"─".repeat(60)}`);
  console.log(`📊 PREPARATION SUMMARY`);
  console.log(`   Queued:  ${emailQueue.length}`);
  console.log(`   Skipped: ${skipped}`);
  console.log(`${"─".repeat(60)}\n`);

  if (emailQueue.length === 0) {
    console.log("Nothing to send.");
    return;
  }

  if (mode === "--dry-run") {
    console.log("🏁 Dry run complete — no emails sent.");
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
    console.log(`⚡ Sending ${emailQueue.length} sponsor emails in batches of 100\n`);
    const results = await sendInBatches(emailQueue);
    console.log(`\n── FINAL SUMMARY ──`);
    console.log(`  Sent:   ${results.sent}`);
    console.log(`  Failed: ${results.failed}`);
  }
}

main().catch(err => { console.error("💀 Fatal:", err); process.exit(1); });
