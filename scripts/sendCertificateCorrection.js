/**
 * sendCertificateCorrection.js
 *
 * Sends the Certificate Correction / Reissue Request email to all 399 Top-400
 * participants. Same name→email mapping as sendCertificates.js, but no
 * attachments — so we can use resend.batch.send() in batches of 100.
 *
 * Usage:
 *   node sendCertificateCorrection.js --dry-run
 *   node sendCertificateCorrection.js --test
 *   node sendCertificateCorrection.js --send
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const { PrismaClient } = require("@prisma/client");
const Handlebars = require("handlebars");
const { sendInBatches } = require("../utils/batchSender");

const CERT_FOLDER = "C:\\Users\\ragha\\OneDrive\\Desktop\\Top 400 Certificates\\Top 400 Certificate";
const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Certificate Correction and Reissue Request - The Integral Cup Season 1";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

// ── Handlebars HTML Template ──────────────────────────────────────────────────
const EMAIL_HTML_TEMPLATE = `<!DOCTYPE html>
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

<p style="margin:0; font-size:16px; font-weight:700; color:#FFFFFF;">
Dear {{firstName}},
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Thank you for your participation in The Integral Cup Season 1. We have completed the distribution of certificates to all qualified participants.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
If you require a correction to your certificate due to any error in your name, institution, or other details, or if you did not receive your certificate despite qualifying for one, please submit your request through the following form:
</p>

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">
<tr>
<td align="left">
<a href="https://docs.google.com/forms/d/e/1FAIpQLSfVIyQZk_dGIJecre7Q7N657goOISCHaqLik7FTJqDi1q6KZw/viewform"
  style="display:inline-block; padding:12px 28px; background-color:#DEDEDE; color:#0F0F0F; text-decoration:none; font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">
  Request Correction →
</a>
</td>
</tr>
</table>

<p style="margin:12px 0 0 0; font-size:13px; color:#BDBDBD;">
🔗 <a href="https://docs.google.com/forms/d/e/1FAIpQLSfVIyQZk_dGIJecre7Q7N657goOISCHaqLik7FTJqDi1q6KZw/viewform" style="color:#BDBDBD; word-break:break-all;">https://docs.google.com/forms/d/e/1FAIpQLSfVIyQZk_dGIJecre7Q7N657goOISCHaqLik7FTJqDi1q6KZw/viewform</a>
</p>

<p style="margin:20px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
All requests will be reviewed and processed within 7–10 business days. You will receive an email confirmation once your corrected or reissued certificate is ready.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Please ensure that you provide accurate information in the form to facilitate prompt processing of your request.
</p>

<hr style="margin:28px 0; border:0; border-top:1px solid #404040;">

<p style="margin:0; font-size:14px; line-height:20px; color:#FFFFFF;">
Best regards,<br>
<b>Team STEMvibe</b><br>
The Integral Cup
</p>

<img src="https://res.cloudinary.com/datqkmmiu/image/upload/v1770434893/STEMvibe_eendcj.png"
  width="110" style="margin-top:12px; display:block; border:0;">

</td>
</tr>

<!-- FOOTER -->
<tr>
<td style="background-color:#0A0A0A; padding:20px 24px; border-top:1px solid #2A2A2A;">
<p style="margin:0; font-size:11px; color:#666666; line-height:18px;">
This email was sent to you because you participated in The Integral Cup Season 1.
</p>
</td>
</tr>

</table>
</td></tr></table>
</body>
</html>`;

const compiledTemplate = Handlebars.compile(EMAIL_HTML_TEMPLATE);

// ── Name extraction (same logic as sendCertificates.js) ───────────────────────
function extractName(filename) {
  const base = filename.replace(/\.pdf+$/i, "");
  const parts = base.split("-");
  if (parts.length < 2) return null;
  const namePart = parts[1];
  const fullName = namePart.replace(/_/g, " ").trim();
  const firstName = fullName.split(" ")[0];
  const normalize = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  return {
    firstName: normalize(firstName),
    fullName: fullName.split(" ").map(normalize).join(" "),
  };
}

// ── In-memory name→email lookup ───────────────────────────────────────────────
function findEmailByName(dbMap, fullName) {
  const searchKey = fullName.trim().toLowerCase();

  if (dbMap.has(searchKey)) {
    const rec = dbMap.get(searchKey);
    return { email: rec.email, matchedName: rec.fullName, matchType: "exact" };
  }

  const matches = [];
  for (const [key, rec] of dbMap.entries()) {
    if (key.includes(searchKey) || searchKey.includes(key)) matches.push(rec);
  }
  if (matches.length === 1) return { email: matches[0].email, matchedName: matches[0].fullName, matchType: "contains" };
  if (matches.length > 1) return { email: matches[0].email, matchedName: matches[0].fullName, matchType: "contains-multiple", ambiguous: true };

  const searchWords = searchKey.split(" ");
  const wordMatches = [];
  for (const [key, rec] of dbMap.entries()) {
    if (searchWords.every(w => key.includes(w))) wordMatches.push(rec);
  }
  if (wordMatches.length === 1) return { email: wordMatches[0].email, matchedName: wordMatches[0].fullName, matchType: "word-overlap" };
  if (wordMatches.length > 1) return { email: wordMatches[0].email, matchedName: wordMatches[0].fullName, matchType: "word-overlap-multiple", ambiguous: true };

  return null;
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  const mode = process.argv[2];
  if (!["--dry-run", "--test", "--send"].includes(mode)) {
    console.log("Usage: node sendCertificateCorrection.js [--dry-run|--test|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  // Read certificate files to extract participant list
  const allFiles = fs.readdirSync(CERT_FOLDER).filter(f => /\.pdf+$/i.test(f));
  console.log(`📁 Found ${allFiles.length} certificate files\n`);

  // Load all registrations from DB
  const prisma = new PrismaClient();
  let allRegistrations;
  let retries = 3;
  while (retries > 0) {
    try {
      allRegistrations = await prisma.registration.findMany({
        select: { email: true, fullName: true },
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
  console.log(`✅ DB loaded — ${allRegistrations.length} registrations\n`);

  // Build lookup map
  const dbMap = new Map();
  for (const reg of allRegistrations) {
    const key = reg.fullName.trim().toLowerCase();
    if (!dbMap.has(key)) dbMap.set(key, reg);
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const emailQueue = [];
  let skipped = 0;

  console.log("🔍 Building name → email mapping...\n");

  for (const file of allFiles) {
    const nameInfo = extractName(file);
    if (!nameInfo) {
      console.log(`   ❌ [PARSE ERROR] ${file}`);
      skipped++;
      continue;
    }

    const result = findEmailByName(dbMap, nameInfo.fullName);
    if (!result) {
      console.log(`   ❌ [NO MATCH]   "${nameInfo.fullName}"`);
      skipped++;
      continue;
    }

    if (!emailRegex.test(result.email)) {
      console.log(`   ❌ [BAD EMAIL]  "${nameInfo.fullName}" → "${result.email}"`);
      skipped++;
      continue;
    }

    // Render Handlebars template and validate
    const rendered = compiledTemplate({ firstName: nameInfo.firstName });
    if (rendered.includes("{{") || !nameInfo.firstName) {
      console.log(`   ❌ [UNFILLED PLACEHOLDER] "${nameInfo.fullName}" — skipped`);
      skipped++;
      continue;
    }

    const tag = result.ambiguous ? "⚠️ " : "✅";
    console.log(`   ${tag} [${result.matchType.toUpperCase()}] "${nameInfo.fullName}" → ${result.email}`);

    emailQueue.push({
      from: EMAIL_FROM,
      to: result.email,
      subject: EMAIL_SUBJECT,
      html: rendered,
    });
  }

  console.log(`\n${"─".repeat(60)}`);
  console.log(`📊 MAPPING SUMMARY`);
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
    console.log(`⚡ Sending ${emailQueue.length} emails in batches of 100\n`);
    const results = await sendInBatches(emailQueue);
    console.log(`\n── SUMMARY ──`);
    console.log(`  Sent:   ${results.sent}`);
    console.log(`  Failed: ${results.failed}`);
  }
}

main().catch(err => { console.error("💀 Fatal:", err); process.exit(1); });
