/**
 * sendRound2QueriesEmail.js — Send the Round 2 queries addressed text email
 *
 * Reads from:
 * 1. TOP400-FINALLY.xlsx (column: email)
 * 2. Wildcard_complete.xlsx (column: Email ID)
 *
 * Usage:
 *   node sendRound2QueriesEmail.js --test
 *   node sendRound2QueriesEmail.js --dry-run
 *   node sendRound2QueriesEmail.js --send
 */

require("dotenv").config();
const path = require("path");
const XLSX = require("xlsx");
const { sendInBatches } = require("../utils/batchSender");

const EMAIL_FROM = "Integral Cup <admin@stemvibe.org>";
const EMAIL_SUBJECT = "Round 2 – AI Orchestrator Guidelines | The Integral Cup 2026";
const TEST_RECIPIENT = "raghavyash25@gmail.com";

const EMAIL_TEXT = `Dear Participant,

DeepSeek remains your primary Orchestrator for Round 2. This does not change.

However, if DeepSeek's servers are unavailable at the start of a Problem, you may switch to ChatGPT as your Orchestrator under the following conditions:

1. Capture a timestamped screenshot of the DeepSeek failure at the exact moment you begin that Problem.
2. Submit this screenshot as part of your Evidence for that Problem. No screenshot = ChatGPT thread inadmissible.
3. For prior context from the previous message, summarizing or copy-pasting the content into the new thread are both acceptable.

The rule is simple: DeepSeek first, always. ChatGPT only if DeepSeek fails.

Good luck.

The Integral Cup Team
contact@stemvibe.org`;

function extractEmails(filePath, emailColumnName) {
  try {
    const wb = XLSX.readFile(path.resolve(__dirname, filePath));
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rawRows = XLSX.utils.sheet_to_json(ws);
    
    return rawRows
      .map(row => String(row[emailColumnName] || "").trim().toLowerCase())
      .filter(Boolean);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err.message);
    return [];
  }
}

async function main() {
  const mode = process.argv[2];
  if (!["--test", "--dry-run", "--send"].includes(mode)) {
    console.log("Usage: node sendRound2QueriesEmail.js [--test|--dry-run|--send]");
    process.exit(1);
  }

  console.log(`\n🚀 Mode: ${mode}\n`);

  const top400Emails = extractEmails("../data/TOP400-FINALLY.xlsx", "email");
  const wildcardEmails = extractEmails("../data/Wildcard_complete.xlsx", "Email ID");

  console.log(`🗄️  Extracted ${top400Emails.length} from TOP400`);
  console.log(`🗄️  Extracted ${wildcardEmails.length} from Wildcard`);

  // Combine and deduplicate just in case
  const allEmails = [...new Set([...top400Emails, ...wildcardEmails])];
  console.log(`🗄️  Total unique emails: ${allEmails.length}\n`);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const emailQueue = [];
  let skipped = 0;

  for (const email of allEmails) {
    if (!emailRegex.test(email)) {
      console.log(`   ❌ Skipped invalid email: "${email}"`);
      skipped++;
      continue;
    }

    emailQueue.push({
      from: EMAIL_FROM,
      to: email,
      subject: EMAIL_SUBJECT,
      text: EMAIL_TEXT,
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
