/**
 * sendMerchEmails.js
 *
 * Sends merchandise emails for 4 categories:
 * - Grand Finale
 * - Wildcard
 * - Top 400 (Round 2)
 * - Centre Coordinator
 *
 * Uses MailerSend Bulk API in batches of 100.
 *
 * Usage:
 *   node sendMerchEmails.js --dry-run
 *   node sendMerchEmails.js --test
 *   node sendMerchEmails.js --send
 */

require("dotenv").config();

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const Handlebars = require("handlebars");

const MERCH_DIR = path.join(__dirname, "../merch");
const EMAIL_FROM = { email: "admin@stemvibe.org", name: "Integral Cup" };
const EMAIL_SUBJECT = "Claim your Official Integral Cup Merchandise";
const TEST_RECIPIENT = "raghavyash25@gmail.com";
const BATCH_SIZE = 100;
const BATCH_DELAY_MS = 62000; // 62 seconds to safely bypass MailerSend's 1 request/min bulk limit


// Read and compile HTML templates
const templates = {
  grandFinale: Handlebars.compile(fs.readFileSync(path.join(MERCH_DIR, "Grand_Finale.html"), "utf8")),
  wildcard: Handlebars.compile(fs.readFileSync(path.join(MERCH_DIR, "Wild_Card.html"), "utf8")),
  top400: Handlebars.compile(fs.readFileSync(path.join(MERCH_DIR, "Top_400.html"), "utf8")),
  coordinator: Handlebars.compile(fs.readFileSync(path.join(MERCH_DIR, "Center_Coordinator.html"), "utf8")),
};

// Load Grand Finale emails into a Map
function loadGrandFinaleEmailsMap() {
  const wb = XLSX.readFile(path.join(MERCH_DIR, "Grand_Finale_Emails.csv"));
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
  const emailMap = new Map();
  for (const row of rows) {
    if (row.fullName && row.email) {
      emailMap.set(String(row.fullName).trim().toLowerCase(), String(row.email).trim());
    }
  }
  return emailMap;
}

const grandFinaleEmailMap = loadGrandFinaleEmailsMap();

// Load data from Excel
function getEmailQueueForCategory(excelFile, templateRenderFn, namePlaceholderKey, isGrandFinale = false) {
  const wb = XLSX.readFile(path.join(MERCH_DIR, excelFile));
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
  const queue = [];
  let skipped = 0;

  for (const row of rows) {
    const rawName = String(row["Name"] || "").trim();
    if (!rawName || rawName === "-") {
      skipped++;
      continue;
    }

    const merchCode = String(row["Coupon Code"] || "").trim();
    if (!merchCode || merchCode === "-") {
      console.log(`   ❌ Skipped: No coupon code for "${rawName}"`);
      skipped++;
      continue;
    }

    let email = "";
    if (isGrandFinale) {
      email = grandFinaleEmailMap.get(rawName.toLowerCase());
      if (!email) {
        // Try fuzzy match if exact match fails
        for (const [key, val] of grandFinaleEmailMap.entries()) {
          if (key.includes(rawName.toLowerCase()) || rawName.toLowerCase().includes(key)) {
            email = val;
            break;
          }
        }
      }
    } else {
      email = String(row["Email"] || "").trim();
    }

    if (!email) {
      console.log(`   ❌ Skipped: No email found for "${rawName}"`);
      skipped++;
      continue;
    }

    let firstName = rawName.split(" ")[0];
    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

    // Render template
    const templateData = { merchCode };
    templateData[namePlaceholderKey] = firstName;

    const rendered = templateRenderFn(templateData);

    // Validate placeholders
    if (rendered.includes("{{") || !firstName || !merchCode) {
      console.log(`   ❌ [UNFILLED PLACEHOLDER] "${rawName}" — skipped`);
      skipped++;
      continue;
    }

    queue.push({
      from: EMAIL_FROM,
      to: [{ email, name: firstName }],
      subject: EMAIL_SUBJECT,
      html: rendered,
      _originalName: rawName
    });
  }

  return { queue, skipped };
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function sendInBatches(queue, mode) {
  let targets = queue;
  if (mode === "--test") {
    targets = [queue[0]];
    targets[0].to = [{ email: TEST_RECIPIENT, name: "Yash" }];
    console.log(`🧪 TEST MODE — sending first email to ${TEST_RECIPIENT}\n`);
  }

  let totalSent = 0;
  let totalFailed = 0;
  
  const batches = [];
  for (let i = 0; i < targets.length; i += BATCH_SIZE) {
    batches.push(targets.slice(i, i + BATCH_SIZE));
  }

  for (let bi = 0; bi < batches.length; bi++) {
    const batch = batches[bi];
    console.log(`\n  Batch ${bi + 1}/${batches.length} — ${batch.length} emails...`);

    // Prepare MailerSend bulk format (it requires an array of email objects)
    const payload = batch.map(item => ({
      from: item.from,
      to: item.to,
      subject: item.subject,
      html: item.html
    }));

    let success = false;
    let retries = 0;
    const maxRetries = 5;

    while (!success && retries <= maxRetries) {
      if (retries > 0) {
        console.log(`  ⚠️ Retrying Batch ${bi + 1}/${batches.length} (Attempt ${retries + 1}/${maxRetries + 1}) after a rate limit/error delay...`);
        // Wait an extra minute to cool down the rate limit
        await sleep(65000);
      }

      try {
        const response = await fetch("https://api.mailersend.com/v1/bulk-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.MAIL_SENDER_API_KEY}`
          },
          body: JSON.stringify(payload)
        });

        if (response.status === 202) {
          console.log(`  ✅ Batch ${bi + 1} accepted by MailerSend.`);
          if (mode === "--test") {
              console.log(`     • Sent to: ${TEST_RECIPIENT} (Original: ${batch[0]._originalName})`);
          }
          totalSent += batch.length;
          success = true;
        } else if (response.status === 429) {
          const errText = await response.text();
          console.error(`  ❌ Batch ${bi + 1} rate limit hit (429):`, errText);
          retries++;
        } else {
          const errText = await response.text();
          console.error(`  ❌ Batch ${bi + 1} error: ${response.status} ${response.statusText}`, errText);
          totalFailed += batch.length;
          break; // Exit retry loop for non-429 errors
        }
      } catch (err) {
        console.error(`  ❌ Batch ${bi + 1} exception:`, err.message);
        retries++;
      }
    }

    if (!success && retries > maxRetries) {
      console.error(`  ❌ Batch ${bi + 1} failed permanently after ${maxRetries} retries.`);
      totalFailed += batch.length;
    }

    if (bi < batches.length - 1 && success) {
      await sleep(BATCH_DELAY_MS);
    }
  }

  return { sent: totalSent, failed: totalFailed };
}

async function main() {
  const mode = process.argv[2];
  if (!["--dry-run", "--test", "--send"].includes(mode)) {
    console.log("Usage: node sendMerchEmails.js [--dry-run|--test|--send] [--skip=N]");
    process.exit(1);
  }

  // Parse skip parameter (e.g. --skip=100)
  const skipArg = process.argv.find(arg => arg.startsWith("--skip="));
  const skipCount = skipArg ? parseInt(skipArg.split("=")[1], 10) : 0;

  console.log(`\n🚀 Mode: ${mode}${skipCount > 0 ? ` (Skipping first ${skipCount} emails)` : ""}\n`);

  console.log("Building email queues...\n");

  const categories = [
    {
      name: "Grand Finale",
      excel: "Grand_Finale_Coupons.xlsx",
      template: templates.grandFinale,
      nameKey: "studentName",
      isGrandFinale: true
    },
    {
      name: "Wildcard",
      excel: "Wildcard_Secure_Coupons.xlsx",
      template: templates.wildcard,
      nameKey: "studentName",
      isGrandFinale: false
    },
    {
      name: "Top 400",
      excel: "Round2_Secure_Coupons.xlsx",
      template: templates.top400,
      nameKey: "studentName",
      isGrandFinale: false
    },
    {
      name: "Center Coordinator",
      excel: "Coordinator_Secure_Coupons.xlsx",
      template: templates.coordinator,
      nameKey: "coordinatorName",
      isGrandFinale: false
    }
  ];

  let masterQueue = [];
  
  for (const cat of categories) {
    console.log(`Processing ${cat.name}...`);
    const { queue, skipped } = getEmailQueueForCategory(cat.excel, cat.template, cat.nameKey, cat.isGrandFinale);
    console.log(`   Queued:  ${queue.length}`);
    console.log(`   Skipped: ${skipped}\n`);
    masterQueue = masterQueue.concat(queue);
  }

  console.log(`${"─".repeat(60)}`);
  console.log(`📊 TOTAL PREPARATION SUMMARY`);
  console.log(`   Total Prepared:  ${masterQueue.length}`);
  
  if (skipCount > 0) {
    console.log(`   Skipping first:  ${skipCount} (Already sent)`);
    masterQueue = masterQueue.slice(skipCount);
    console.log(`   Remaining:       ${masterQueue.length}`);
  } else {
    console.log(`   Total Queued:    ${masterQueue.length}`);
  }
  console.log(`${"─".repeat(60)}\n`);

  if (masterQueue.length === 0) {
    console.log("Nothing to send.");
    return;
  }

  if (mode === "--dry-run") {
    console.log("🏁 Dry run complete — no emails sent.");
    return;
  }

  console.log(`⚡ Sending ${mode === '--test' ? 1 : masterQueue.length} emails using MailerSend in batches of ${BATCH_SIZE}\n`);
  const results = await sendInBatches(masterQueue, mode);

  console.log(`\n── FINAL SUMMARY ──`);
  console.log(`  Sent:   ${results.sent}`);
  console.log(`  Failed: ${results.failed}`);
}

main().catch(err => { console.error("💀 Fatal:", err); process.exit(1); });
