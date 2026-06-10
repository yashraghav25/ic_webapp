/**
 * sendTop400Email.js — Send the Top 400 qualification email
 *
 * Usage:
 *   node sendTop400Email.js --test
 *   node sendTop400Email.js --dry-run
 *   node sendTop400Email.js --send
 */

require("dotenv").config();

const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");
const { sendInBatches } = require("../utils/batchSender");

const FILE_PATH = "../data/Final_top400.xlsx";

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Integral Cup 2026 – Round 2 Qualification";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const EMAIL_HTML = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="margin:0; padding:0; background-color:#0F0F0F;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0F0F0F;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" border="0"
  style="width:600px; max-width:600px; font-family:Arial, Helvetica, sans-serif; background-color:#0F0F0F; border:1px solid #404040;">

<!-- HEADER -->
<tr>
<td align="center" style="background-color:#151515; padding:28px 20px;">
<img src="https://res.cloudinary.com/djixasaff/image/upload/v1770312817/integral-cup-header-mail_g9phal.png"
  alt="Integral Cup 2026" width="520"
  style="width:100%; max-width:520px; height:auto; display:block; border:0;">
</td>
</tr>

<!-- BODY -->
<tr>
<td style="padding:30px 24px;">

<!-- GREETING -->
<p style="margin:0; font-size:20px; font-weight:700; text-transform:uppercase; color:#F33F3F;">
HELLO {{NAME}},
</p>

<!-- HEADLINE -->
<p style="margin:18px 0 0 0; font-size:24px; font-weight:700; text-transform:uppercase; color:#DEDEDE;">
YOU HAVE QUALIFIED FOR ROUND 2.
</p>

<!-- MESSAGE -->
<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Congratulations. Based on your performance in Round 1, you have been selected to compete in Round 2 of The Integral Cup 2026.
</p>

<hr style="margin:24px 0; border:0; border-top:1px solid #404040;">

<!-- ROUND 2 DETAILS -->
<p style="margin:0; font-size:14px; font-weight:700; text-transform:uppercase; color:#DEDEDE;">
ROUND 2 - ONLINE OPEN-BOOK OLYMPIAD
</p>

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px; background-color:#141414; border:1px solid #2A2A2A;">
<tr>
<td style="padding:16px; border-left:3px solid #F33F3F;">
<p style="margin:0; font-size:14px; line-height:22px; color:#FFFFFF;">
Round 2 will be held on <b style="color:#DEDEDE;">Sunday, 29th March 2026</b>, from <b style="color:#DEDEDE;">8:00 PM to 12:00 midnight IST</b>.
</p>
</td>
</tr>
</table>

<p style="margin:18px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
The exam is open-book. You may refer to your notes, textbooks, and online resources during the exam. However, collaboration with any other person - in any form - is strictly not permitted. All work submitted must be your own.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Further instructions regarding the platform and access link will be shared closer to the date. Keep an eye on your registered email.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF; font-weight:700;">
We look forward to seeing your work.
</p>

<hr style="margin:24px 0; border:0; border-top:1px solid #404040;">

<!-- CTA -->
<table width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="left">
<a href="https://www.theintegralcup.in/leaderboard"
style="display:inline-block; padding:12px 28px; background-color:#DEDEDE; color:#0F0F0F; text-decoration:none; font-size:13px; font-weight:700; text-transform:uppercase;">
VIEW LEADERBOARD
</a>
</td>
</tr>
</table>

<!-- CLOSING -->
<p style="margin:24px 0 0 0; font-size:14px; line-height:20px; color:#FFFFFF;">
The Integral Cup Team<br>
STEMvibe
</p>

<img src="https://res.cloudinary.com/datqkmmiu/image/upload/v1770434893/STEMvibe_eendcj.png"
  width="110" style="margin-top:12px; display:block; border:0;">

</td>
</tr>

<!-- FOOTER -->
<tr>
<td style="background-color:#0A0A0A; padding:20px 24px; border-top:1px solid #2A2A2A;">
<p style="margin:0; font-size:11px; color:#666666; line-height:18px;">
This email was sent to {{email}} because you have qualified for Round 2 of The Integral Cup 2026.
</p>
</td>
</tr>

</table>
</td></tr></table>
</body>
</html>
`;

async function main() {
  const mode = process.argv[2];
  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendTop400Email.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  const wb = XLSX.readFile(path.resolve(__dirname, FILE_PATH));
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rawRows = XLSX.utils.sheet_to_json(ws);

  const compiledTemplate = Handlebars.compile(EMAIL_HTML);
  console.log("📄 Template compiled");
  
  const emailQueue = [];
  let skipped = 0;

  console.log(`🗄️  Found ${rawRows.length} rows in Excel\n`);

  for (const row of rawRows) {
    const rawName = String(row["fullName"] || "").trim();
    const rawEmail = String(row["email"] || "").trim().toLowerCase();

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
      NAME: firstName || "Applicant",
      email: rawEmail,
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
