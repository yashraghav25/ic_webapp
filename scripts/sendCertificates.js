/**
 * sendCertificates.js
 *
 * Reads certificates from the folder, extracts participant names from filenames,
 * looks up emails in NeonDB via Prisma, and sends personalized emails with
 * the certificate attached via Resend.
 *
 * Usage:
 *   node sendCertificates.js --dry-run     → logs all mappings, no emails sent
 *   node sendCertificates.js --test        → sends first match to raghavyash25@gmail.com
 *   node sendCertificates.js --send        → sends all emails
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const { PrismaClient } = require("@prisma/client");
const { Resend } = require("resend");
const Handlebars = require("handlebars");

const CERT_FOLDER = "C:\\Users\\ragha\\OneDrive\\Desktop\\Top 400 Certificates\\Top 400 Certificate";
const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Your Integral Cup 2026 Certificate of Participation";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const BATCH_SIZE = 100;
const BATCH_DELAY_MS = 1100;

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
YOUR CERTIFICATE IS HERE.
</p>

<p style="margin:16px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
Thank you for participating in Round 1 of The Integral Cup 2026. Your certificate of participation is attached to this email.
</p>

<p style="margin:12px 0 0 0; font-size:14px; line-height:22px; color:#FFFFFF;">
We hope you enjoyed the experience. Stay tuned for future editions of The Integral Cup.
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
This email was sent to you because you participated in Round 1 of The Integral Cup 2026.
</p>
</td>
</tr>

</table>
</td></tr></table>
</body>
</html>`;

const compiledTemplate = Handlebars.compile(EMAIL_HTML_TEMPLATE);

/**
 * Extract name from filename.
 * Pattern: Certificate-{First}_{Last}-{Institute}.pdf
 * Returns: { firstName, fullName }
 */
function extractName(filename) {
  // Remove extension
  const base = filename.replace(/\.pdf+$/i, ""); // handles double ext like .pdff
  // Split on hyphens: ["Certificate", "FirstName_LastName", "Institute"]
  const parts = base.split("-");
  if (parts.length < 2) return null;

  const namePart = parts[1]; // e.g. "Dheeraj_Thamman"
  const fullName = namePart.replace(/_/g, " ").trim(); // "Dheeraj Thamman"
  const firstName = fullName.split(" ")[0];
  // Normalize: Title Case
  const normalize = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  return {
    rawName: fullName,
    firstName: normalize(firstName),
    fullName: fullName.split(" ").map(normalize).join(" "),
  };
}

/**
 * Look up a registration by full name using the pre-loaded dbMap.
 * Tries exact match first, then partial match by checking if any key contains
 * all words of the search name.
 */
function findEmailByName(dbMap, fullName) {
  const searchKey = fullName.trim().toLowerCase();

  // 1. Exact match
  if (dbMap.has(searchKey)) {
    const rec = dbMap.get(searchKey);
    return { email: rec.email, matchedName: rec.fullName, matchType: "exact" };
  }

  // 2. Partial match — DB name contains the extracted name
  const matches = [];
  for (const [key, rec] of dbMap.entries()) {
    if (key.includes(searchKey) || searchKey.includes(key)) {
      matches.push(rec);
    }
  }
  if (matches.length === 1) {
    return { email: matches[0].email, matchedName: matches[0].fullName, matchType: "contains" };
  }
  if (matches.length > 1) {
    return { email: matches[0].email, matchedName: matches[0].fullName, matchType: "contains-multiple", ambiguous: true };
  }

  // 3. Word-overlap match — every word in the extracted name appears in the DB name
  const searchWords = searchKey.split(" ");
  const wordMatches = [];
  for (const [key, rec] of dbMap.entries()) {
    if (searchWords.every(w => key.includes(w))) {
      wordMatches.push(rec);
    }
  }
  if (wordMatches.length === 1) {
    return { email: wordMatches[0].email, matchedName: wordMatches[0].fullName, matchType: "word-overlap" };
  }
  if (wordMatches.length > 1) {
    return { email: wordMatches[0].email, matchedName: wordMatches[0].fullName, matchType: "word-overlap-multiple", ambiguous: true };
  }

  return null;
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const mode = process.argv[2];
  if (!["--dry-run", "--test", "--send"].includes(mode)) {
    console.log("Usage: node sendCertificates.js [--dry-run|--test|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  // Read all certificate files
  const allFiles = fs.readdirSync(CERT_FOLDER).filter((f) => f.toLowerCase().endsWith(".pdf") || f.endsWith(".pdff"));
  console.log(`📁 Found ${allFiles.length} certificate files\n`);

  // Connect to DB — use the same pattern as the working scripts (no datasources override)
  const prisma = new PrismaClient();

  // Pre-load ALL registrations once to avoid N+1 queries
  let allRegistrations;
  let retries = 5;
  while (retries > 0) {
    try {
      allRegistrations = await prisma.registration.findMany({
        select: { email: true, fullName: true },
      });
      break;
    } catch (e) {
      retries--;
      if (retries === 0) throw e;
      console.log(`DB connection failed, retrying in 5s... (${retries} left)`);
      await new Promise(r => setTimeout(r, 5000));
    }
  }
  await prisma.$disconnect();
  console.log(`✅ DB loaded — ${allRegistrations.length} registrations\n`);

  // Build a lookup map: normalised fullName → { email, fullName }
  const dbMap = new Map();
  for (const reg of allRegistrations) {
    const key = reg.fullName.trim().toLowerCase();
    if (!dbMap.has(key)) dbMap.set(key, reg);
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const queue = [];       // { file, filePath, name, email, matchType }
  const noMatch = [];     // { file, extractedName }
  const ambiguous = [];   // { file, extractedName, email }

  // ── PHASE 1: Build mapping ────────────────────────────────────────────────
  console.log("🔍 Building name → email mapping...\n");
  for (const file of allFiles) {
    const nameInfo = extractName(file);
    if (!nameInfo) {
      console.log(`   ❌ [PARSE ERROR] Cannot parse: ${file}`);
      noMatch.push({ file, extractedName: "PARSE_ERROR" });
      continue;
    }

    const result = findEmailByName(dbMap, nameInfo.fullName);

    if (!result) {
      console.log(`   ❌ [NO MATCH]   "${nameInfo.fullName}" — ${file}`);
      noMatch.push({ file, extractedName: nameInfo.fullName });
      continue;
    }

    if (!emailRegex.test(result.email)) {
      console.log(`   ❌ [BAD EMAIL]  "${nameInfo.fullName}" → "${result.email}" — ${file}`);
      noMatch.push({ file, extractedName: nameInfo.fullName });
      continue;
    }

    const tag = result.ambiguous ? "⚠️ " : "✅";
    const matchLabel = result.ambiguous ? `[${result.matchType.toUpperCase()}]` : `[${result.matchType.toUpperCase()}]`;
    console.log(`   ${tag} ${matchLabel} "${nameInfo.fullName}" → ${result.email} (DB: "${result.matchedName}")`);

    if (result.ambiguous) {
      ambiguous.push({ file, extractedName: nameInfo.fullName, email: result.email });
    }

    const rendered = compiledTemplate({ firstName: nameInfo.firstName });

    // Handlebars validation — ensure no unfilled placeholders remain
    if (rendered.includes("{{" ) || !nameInfo.firstName) {
      console.log(`   ❌ [UNFILLED PLACEHOLDER] "${nameInfo.fullName}" — skipped`);
      noMatch.push({ file, extractedName: nameInfo.fullName });
      continue;
    }

    queue.push({
      file,
      filePath: path.join(CERT_FOLDER, file),
      firstName: nameInfo.firstName,
      fullName: nameInfo.fullName,
      email: result.email,
      matchType: result.matchType,
      renderedHtml: rendered,
    });
  }

  await prisma.$disconnect();

  // ── PHASE 1 SUMMARY ──────────────────────────────────────────────────────
  console.log(`\n${"─".repeat(60)}`);
  console.log(`📊 MAPPING SUMMARY`);
  console.log(`   Matched:    ${queue.length}`);
  console.log(`   No match:   ${noMatch.length}`);
  console.log(`   Ambiguous:  ${ambiguous.length} (first result used)`);
  console.log(`${"─".repeat(60)}\n`);

  if (noMatch.length > 0) {
    console.log("⚠️  UNMATCHED FILES:");
    noMatch.forEach(({ file, extractedName }) => console.log(`   • ${extractedName} — ${file}`));
    console.log();
  }

  if (mode === "--dry-run") {
    console.log("🏁 Dry run complete — no emails sent.");
    return;
  }

  if (queue.length === 0) {
    console.log("Nothing to send.");
    return;
  }

  // ── PHASE 2: Send individually (PDFs are ~1MB each — batch API 413s) ──────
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
  const SEND_DELAY_MS = 600; // ~1.6/sec — under Resend's 2/sec rate limit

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

    // Rate limit delay between sends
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

main().catch((err) => {
  console.error("💀 Fatal:", err);
  process.exit(1);
});
