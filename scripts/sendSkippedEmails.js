/**
 * sendSkippedEmails.js — Send exam-link emails to previously skipped users
 *
 * Handles:
 * - ISI Bangalore users → uses user-provided POC details
 * - Users without login creds → generates username from first name
 * - mohammedkhaledhussain18@gmail.com (appId 31420078, missing from creds)
 *
 * Usage:
 *   node sendSkippedEmails.js --dry-run
 *   node sendSkippedEmails.js --send
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");
const { PrismaClient } = require("@prisma/client");
const { sendInBatches } = require("../utils/batchSender");

// ─── Config ──────────────────────────────────────────────────────────────────

const LOGIN_CREDS_XLSX = path.resolve(__dirname, "../public/login-creds-tic.xlsx");
const TEMPLATE_PATH = path.resolve(__dirname, "../templates/test-link-mail.html");

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Integral Cup 2026 – Your Exam Link & Login Credentials";

// ISI Bangalore POC details (user-provided)
const ISI_BANGALORE_POC = {
  coordinator_1_name: "Souparna Pal",
  coordinator_1_email: "souparna25pal@gmail.com",
  coordinator_1_phone: "9805342171",
  coordinator_2_name: "Aayusman Mallick",
  coordinator_2_email: "aayusmanm@gmail.com",
  coordinator_2_phone: "9051786086",
};

// Emails from the skipped log that we can now resolve
const SKIPPED_EMAILS = [
  // ISI Bangalore users
  "aritrabhamajumdar.math@gmail.com",
  "alluvadarevanth@gmail.com",
  "saiprabhav.ss@gmail.com",
  "kushwahashrajal@gmail.com",
  "bmat2551@isibang.ac.in",
  "sayanbhadra0816@gmail.com",
  "somannavarms@gmail.com",
  "sanket8188@gmail.com",
  "devduttam@iisc.ac.in",
  "sathvik013@gmail.com",
  // Missing from login creds
  "mohammedkhaledhussain18@gmail.com",
];

// Required fields
const REQUIRED_FIELDS = [
  "name", "email", "applicationId", "center_name",
  "track1", "track2", "track3", "username",
  "coordinator_1_name", "coordinator_1_email", "coordinator_1_phone",
  "coordinator_2_name", "coordinator_2_email", "coordinator_2_phone",
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function loadLoginCreds(filePath) {
  const wb = XLSX.readFile(path.resolve(filePath));
  const ws = wb.Sheets[wb.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(ws);
  const map = new Map();
  for (const row of data) {
    map.set(String(row.applicationId).trim(), (row.username || "").toString().trim());
  }
  return map;
}

function generateUsername(fullName) {
  const firstName = (fullName || "").trim().split(/\s+/)[0] || "";
  return firstName.toLowerCase();
}

function loadTemplate(filePath) {
  const html = fs.readFileSync(path.resolve(filePath), "utf-8");
  return Handlebars.compile(html);
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const mode = process.argv[2];
  if (!["--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendSkippedEmails.js [--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  const credsMap = loadLoginCreds(LOGIN_CREDS_XLSX);
  console.log(`📂 Login creds: ${credsMap.size} entries`);

  const compiledTemplate = loadTemplate(TEMPLATE_PATH);
  console.log("📄 Template compiled\n");

  // Fetch the specific users from DB
  const prisma = new PrismaClient();
  let users;
  try {
    users = await prisma.registration.findMany({
      where: { email: { in: SKIPPED_EMAILS } },
      select: {
        fullName: true,
        email: true,
        applicationId: true,
        centre1: true,
        track1: true,
        track2: true,
        track3: true,
      },
    });
  } finally {
    await prisma.$disconnect();
  }

  console.log(`🗄️  Found ${users.length} users in DB\n`);

  const emailQueue = [];
  let skipped = 0;

  for (const reg of users) {
    const appId = (reg.applicationId || "").trim();
    const email = (reg.email || "").trim();
    const centerRaw = (reg.centre1 || "").trim();

    // Determine username: from creds or generate
    let username = credsMap.get(appId);
    if (!username) {
      username = generateUsername(reg.fullName);
      console.log(`   ⚙️  Generated username "${username}" for ${email} (appId: ${appId})`);
    }

    if (!username) {
      console.log(`   ❌ Skipped ${email}: could not determine username`);
      skipped++;
      continue;
    }

    if (!appId) {
      console.log(`   ❌ Skipped ${email}: missing applicationId`);
      skipped++;
      continue;
    }

    // Use ISI Bangalore POC for these users
    const coordData = ISI_BANGALORE_POC;

    const data = {
      name: (reg.fullName || "").trim(),
      email: email,
      applicationId: appId,
      center_name: centerRaw,
      track1: (reg.track1 || "").trim(),
      track2: (reg.track2 || "").trim(),
      track3: (reg.track3 || "").trim(),
      username: username,
      ...coordData,
    };

    // Validate
    const missing = REQUIRED_FIELDS.filter(f => !data[f] || String(data[f]).trim() === "");
    if (missing.length > 0) {
      console.log(`   ❌ Skipped ${email}: missing ${missing.join(", ")}`);
      skipped++;
      continue;
    }

    const html = compiledTemplate(data);
    if (html.includes("{{") || html.includes("undefined")) {
      console.log(`   ❌ Skipped ${email}: unresolved placeholders`);
      skipped++;
      continue;
    }

    emailQueue.push({
      from: EMAIL_FROM,
      to: email,
      subject: EMAIL_SUBJECT,
      html: html,
      _meta: { email, applicationId: appId, centerName: centerRaw },
    });

    console.log(`   ✅ Queued: ${email} (${appId}) — username: ${username}`);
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

  if (mode === "--send") {
    const cleanQueue = emailQueue.map(({ _meta, ...rest }) => rest);
    const results = await sendInBatches(cleanQueue);
    console.log(`\n✅ Sent: ${results.sent} | ❌ Failed: ${results.failed}`);
  }
}

main().catch((err) => {
  console.error("💀 Fatal:", err);
  process.exit(1);
});
