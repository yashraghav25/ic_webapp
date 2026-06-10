/**
 * sendReissuedCertificates.js
 *
 * Reads Reissue Request (Responses).xlsx for Email Address and Full Name.
 * Finds the corresponding re-issued certificate PDF.
 * Sends the email using Resend with Handlebars.
 *
 * Usage:
 *   node sendReissuedCertificates.js --dry-run
 *   node sendReissuedCertificates.js --test
 *   node sendReissuedCertificates.js --send
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");
const { Resend } = require("resend");

const EXCEL_PATH = path.resolve(__dirname, "../data/Reissue Request (Responses).xlsx");
const CERT_FOLDER = "C:\\Users\\ragha\\Downloads\\Re-issue Round 2-20260513T060338Z-3-001\\Re-issue Round 2";
const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Certificate Correction and Reissue - The Integral Cup Season 1";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const resend = new Resend(process.env.RESEND_API_KEY);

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
  alt="Integral Cup 2026" width="520"
  style="width:100%; max-width:520px; height:auto; display:block; border:0;">
</td>
</tr>

<tr>
<td style="padding:30px 24px;">

<p style="margin:0; font-size:20px; font-weight:700; text-transform:uppercase; color:#F33F3F;">
HELLO {{firstName}},
</p>

<p style="margin:18px 0 0 0; font-size:24px; font-weight:700; text-transform:uppercase; color:#DEDEDE;">
YOUR RE-ISSUED CERTIFICATE.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Please find attached your corrected/re-issued certificate for The Integral Cup Season 1.
</p>

<p style="margin:12px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
If you have any further questions or concerns, please reply to this email.
</p>

<hr style="margin:28px 0; border:0; border-top:1px solid #404040;">

<p style="margin:0; font-size:14px; line-height:20px; color:#FFFFFF;">
Best regards,<br>
<b>The Integral Cup Team</b><br>
STEMvibe
</p>

<img src="https://res.cloudinary.com/datqkmmiu/image/upload/v1770434893/STEMvibe_eendcj.png"
  width="110" style="margin-top:12px; display:block; border:0;">

</td>
</tr>

<tr>
<td style="background-color:#0A0A0A; padding:20px 24px; border-top:1px solid #2A2A2A;">
<p style="margin:0; font-size:11px; color:#666666; line-height:18px;">
This email was sent to you because you requested a certificate correction for The Integral Cup Season 1.
</p>
</td>
</tr>

</table>
</td></tr></table>
</body>
</html>`;

const compiledTemplate = Handlebars.compile(EMAIL_HTML_TEMPLATE);

function normalizeName(name) {
  return name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}

function findMatchingFile(excelName, allFiles) {
  const normExcelName = normalizeName(excelName);
  
  for (const file of allFiles) {
    const parts = file.replace(/\.pdf+$/i, "").split("-");
    if (parts.length >= 2) {
      const namePart = parts[parts.length - 1]; // e.g. "Mohit_Pravin_So"
      const normFilePart = normalizeName(namePart);
      
      if (normExcelName.includes(normFilePart) || normFilePart.includes(normExcelName)) {
        return file;
      }
    }
  }
  return null;
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const mode = process.argv[2];
  if (!["--dry-run", "--test", "--send"].includes(mode)) {
    console.log("Usage: node sendReissuedCertificates.js [--dry-run|--test|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  const allFiles = fs.readdirSync(CERT_FOLDER).filter(f => /\.pdf+$/i.test(f));
  console.log(`📁 Found ${allFiles.length} certificate files in folder.\n`);

  const wb = XLSX.readFile(EXCEL_PATH);
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rawRows = XLSX.utils.sheet_to_json(ws);
  console.log(`🗄️  Found ${rawRows.length} rows in Excel.\n`);

  const queue = [];
  let skipped = 0;
  
  for (const row of rawRows) {
    const rawEmail = String(row["Email Address"] || "").trim();
    const rawName = String(row["Full Name"] || "").trim();

    if (!rawEmail || !rawName) {
      console.log(`   ❌ Skipped row: missing email or name.`);
      skipped++;
      continue;
    }

    const matchedFile = findMatchingFile(rawName, allFiles);
    
    if (!matchedFile) {
      console.log(`   ❌ [NO MATCH] "${rawName}" -> No file found`);
      skipped++;
      continue;
    }

    console.log(`   ✅ [MATCH] "${rawName}" -> ${matchedFile}`);
    
    let firstName = rawName.split(" ")[0];
    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

    const rendered = compiledTemplate({ firstName });
    if (rendered.includes("{{") || !firstName) {
      console.log(`   ❌ [UNFILLED PLACEHOLDER] "${rawName}" — skipped`);
      skipped++;
      continue;
    }

    queue.push({
      file: matchedFile,
      filePath: path.join(CERT_FOLDER, matchedFile),
      firstName: firstName,
      fullName: rawName,
      email: rawEmail,
      renderedHtml: rendered
    });
  }

  console.log(`\n${"─".repeat(60)}`);
  console.log(`📊 MAPPING SUMMARY`);
  console.log(`   Queued:  ${queue.length}`);
  console.log(`   Skipped: ${skipped}`);
  console.log(`${"─".repeat(60)}\n`);

  if (queue.length === 0) {
    console.log("Nothing to send.");
    return;
  }

  if (mode === "--dry-run") {
    console.log("🏁 Dry run complete — no emails sent.");
    return;
  }

  const SEND_DELAY_MS = 600;
  let targets = queue;

  if (mode === "--test") {
    targets = [queue[0]];
    console.log(`🧪 TEST MODE — sending first certificate to ${TEST_RECIPIENT}\n`);
    console.log(`   Certificate: ${targets[0].file}`);
    console.log(`   Original recipient would be: ${targets[0].email}\n`);
  } else {
    console.log(`⚡ Sending ${targets.length} certificate emails one-by-one (PDF attachments)\n`);
  }

  let totalSent = 0;
  let totalFailed = 0;

  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const toEmail = mode === "--test" ? TEST_RECIPIENT : item.email;

    try {
      const fileBuffer = fs.readFileSync(item.filePath);
      const fileName = path.basename(item.filePath).replace(/\.pdff$/i, ".pdf");

      await resend.emails.send({
        from: EMAIL_FROM,
        to: toEmail,
        subject: EMAIL_SUBJECT,
        html: item.renderedHtml,
        attachments: [{ filename: fileName, content: fileBuffer }],
      });

      console.log(`  [${i + 1}/${targets.length}] ✅ ${item.fullName} → ${toEmail}`);
      totalSent++;
    } catch (err) {
      console.error(`  [${i + 1}/${targets.length}] ❌ FAILED ${item.fullName} → ${toEmail}: ${err.message}`);
      totalFailed++;
    }

    if (i < targets.length - 1) {
      await sleep(SEND_DELAY_MS);
    }
  }

  console.log(`\n${"─".repeat(60)}`);
  console.log(`── FINAL SUMMARY ──`);
  console.log(`   Sent:   ${totalSent}`);
  console.log(`   Failed: ${totalFailed}`);
  console.log(`${"─".repeat(60)}\n`);
}

main().catch(err => { console.error("💀 Fatal:", err); process.exit(1); });
