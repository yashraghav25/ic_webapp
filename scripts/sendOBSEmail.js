/**
 * sendOBSEmail.js — Send the Round 2 Mandatory OBS Recording Instructions
 *
 * Reads from:
 * 1. TOP400-FINALLY.xlsx (columns: fullName, email)
 * 2. Wildcard_complete.xlsx (columns: Name, Email ID)
 *
 * Usage:
 *   node sendOBSEmail.js --test
 *   node sendOBSEmail.js --dry-run
 *   node sendOBSEmail.js --send
 */

require("dotenv").config();
const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");
const { sendInBatches } = require("../utils/batchSender");

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Round 2 – Mandatory Recording Instructions | The Integral Cup 2026";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const EMAIL_TEXT = `Dear Participant,

Recording your screen, camera, and audio via OBS is mandatory for a valid Round 2 submission.

Please go through the PDF: https://drive.google.com/file/d/1V-_UYfiypL8XCf142mRinxsg_OUHOdAC/view?usp=sharing for setup instructions. Key things to do before the exam:

- Download OBS from obsproject.com
- Add a Display Capture source for your screen
- Add a Video Capture Device for your camera — your face must be clearly visible
- Add an Audio Input Capture for your microphone — verify it is working in the Audio Mixer
- Go to File > Settings > Video and set Output Resolution to 960x540 and FPS to 10 to keep the file size manageable
- Press Start Recording before the exam begins and Stop Recording only after you are done

Your final video must be named: *TIC_{{name}}_{{email}}*.mkv

Make sure to test your full setup before 8:00 PM tonight.

For any issues, reach us on WhatsApp: https://chat.whatsapp.com/FHgC8YPBm733o62C7T9SM4

Best,
The Integral Cup Team
theintegralcup.in`;

function extractUsers(filePath, nameCol, emailCol) {
  try {
    const wb = XLSX.readFile(path.resolve(__dirname, filePath));
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rawRows = XLSX.utils.sheet_to_json(ws);
    
    return rawRows.map(row => {
      const email = String(row[emailCol] || "").trim().toLowerCase();
      const rawName = String(row[nameCol] || "").trim();
      let firstName = rawName.split(/\s+/)[0] || "Participant";
      // capitalizes first letter, rest unchanged (or lowercase, let's keep it safe)
      firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
      
      // format email for filename (replace @ with _, . with _)
      const safeEmail = email.replace(/[@.]/g, "_");
      const safeName = firstName.replace(/[^a-zA-Z0-9]/g, "");

      return { email, firstName: safeName, safeEmail };
    }).filter(user => !!user.email);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err.message);
    return [];
  }
}

async function main() {
  const mode = process.argv[2];
  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendOBSEmail.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  const top400Users = extractUsers("../data/TOP400-FINALLY.xlsx", "fullName", "email");
  const wildcardUsers = extractUsers("../data/Wildcard_complete.xlsx", "Name", "Email ID");

  console.log(`🗄️  Extracted ${top400Users.length} from TOP400`);
  console.log(`🗄️  Extracted ${wildcardUsers.length} from Wildcard`);

  // Combine and deduplicate
  const uniqueEmails = new Set();
  const allUsers = [];

  for (const user of [...top400Users, ...wildcardUsers]) {
    if (!uniqueEmails.has(user.email)) {
      uniqueEmails.add(user.email);
      allUsers.push(user);
    }
  }

  console.log(`🗄️  Total unique users: ${allUsers.length}\n`);

  const compiledTemplate = Handlebars.compile(EMAIL_TEXT);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const emailQueue = [];
  let skipped = 0;

  for (const user of allUsers) {
    if (!emailRegex.test(user.email)) {
      console.log(`   ❌ Skipped invalid email: "${user.email}"`);
      skipped++;
      continue;
    }

    const text = compiledTemplate({
      name: user.firstName,
      email: user.safeEmail
    });

    emailQueue.push({
      from: EMAIL_FROM,
      to: user.email,
      subject: EMAIL_SUBJECT,
      text: text,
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
