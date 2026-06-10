/**
 * sendQuickNotice.js — Send a quick notice email to all registered users
 *
 * Usage:
 *   node sendQuickNotice.js --test
 *   node sendQuickNotice.js --dry-run
 *   node sendQuickNotice.js --send
 */

require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { sendInBatches } = require("../utils/batchSender");

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Integral Cup 2026 – Updated Login Credentials & Access Links";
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

<p style="margin:0; font-size:16px; line-height:26px; color:#FFFFFF;">
Dear applicant,
</p>

<p style="margin:18px 0 0 0; font-size:15px; line-height:24px; color:#FFFFFF;">
The <b>username</b> and <b>password</b> are both your respective <b style="color:#F33F3F;">Application IDs</b>.
</p>

<p style="margin:18px 0 0 0; font-size:15px; line-height:24px; color:#FFFFFF;">
Here are the access links:
</p>

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;">
<tr>
<td style="padding:8px 14px; background-color:#1A1A1A; border-left:3px solid #F33F3F;">
<a href="http://13.50.27.134/" style="color:#F33F3F; text-decoration:none; font-size:15px; font-weight:700;">
http://13.50.27.134/
</a>
</td>
</tr>
<tr>
<td style="padding:8px 14px; background-color:#141414; border-left:3px solid #F33F3F;">
<a href="http://13.51.129.148/" style="color:#F33F3F; text-decoration:none; font-size:15px; font-weight:700;">
http://13.51.129.148/
</a>
</td>
</tr>
<tr>
<td style="padding:8px 14px; background-color:#1A1A1A; border-left:3px solid #F33F3F;">
<a href="http://16.170.18.78/" style="color:#F33F3F; text-decoration:none; font-size:15px; font-weight:700;">
http://16.170.18.78/
</a>
</td>
</tr>
</table>

<p style="margin:24px 0 0 0; font-size:14px; line-height:20px; color:#FFFFFF;">
Thanks,<br>
<b>The Integral Cup Team</b><br>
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
This email was sent because you are a registered participant of The Integral Cup 2026.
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
    console.log("Usage: node sendQuickNotice.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\\n🚀 Mode: ${mode}\\n`);

  const prisma = new PrismaClient();
  let registrations;
  try {
    registrations = await prisma.registration.findMany({
      select: { email: true },
    });
  } finally {
    await prisma.$disconnect();
  }

  console.log(`🗄️  Found ${registrations.length} registrations\\n`);

  const emails = registrations
    .map(r => (r.email || "").trim())
    .filter(e => e.length > 0);

  const emailQueue = emails.map(email => ({
    from: EMAIL_FROM,
    to: email,
    subject: EMAIL_SUBJECT,
    html: EMAIL_HTML,
  }));

  if (mode === "--dry-run") {
    console.log(`🏁 Dry run — would send ${emailQueue.length} emails.`);
    return;
  }

  if (mode === "--test") {
    console.log(`🧪 Sending test to ${TEST_RECIPIENT}`);
    const results = await sendInBatches([{ from: EMAIL_FROM, to: TEST_RECIPIENT, subject: EMAIL_SUBJECT, html: EMAIL_HTML }]);
    console.log(`\\n✅ Sent: ${results.sent} | ❌ Failed: ${results.failed}`);
    return;
  }

  if (mode === "--send") {
    console.log(`⚡ Sending ${emailQueue.length} emails\\n`);
    const results = await sendInBatches(emailQueue);
    console.log(`\\n── SUMMARY ──`);
    console.log(`  Sent:   ${results.sent}`);
    console.log(`  Failed: ${results.failed}`);
  }
}

main().catch(err => { console.error("💀 Fatal:", err); process.exit(1); });
