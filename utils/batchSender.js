/**
 * Batch Sender Utility
 * Sends emails using the Resend batch API with rate limiting.
 */

const { Resend } = require("resend");

// Initialize Resend client
const resend = new Resend(process.env.RESEND_API_KEY);

const BATCH_SIZE = 100;
const DELAY_BETWEEN_BATCHES_MS = 1100; // slightly over 1s for safety

/**
 * Sleep helper
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Split an array into chunks of the given size.
 */
function chunk(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/**
 * Send all emails in batches.
 *
 * @param {Array<{from: string, to: string, subject: string, html: string}>} emailObjects
 * @param {Function} onBatchComplete - callback(batchIndex, totalBatches, results)
 * @returns {Promise<{sent: number, failed: number, errors: Array}>}
 */
async function sendInBatches(emailObjects, onBatchComplete) {
  const batches = chunk(emailObjects, BATCH_SIZE);
  let totalSent = 0;
  let totalFailed = 0;
  const errors = [];

  console.log(`\n📬 Sending ${emailObjects.length} emails in ${batches.length} batches (size: ${BATCH_SIZE})\n`);

  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    const batchNum = i + 1;

    console.log(`  Batch ${batchNum}/${batches.length} — ${batch.length} emails...`);

    try {
      const result = await resend.batch.send(batch);

      if (result.error) {
        console.error(`  ❌ Batch ${batchNum} error:`, result.error);
        totalFailed += batch.length;
        errors.push({ batch: batchNum, error: result.error });
      } else {
        totalSent += batch.length;
        console.log(`  ✅ Batch ${batchNum} sent successfully`);
      }
    } catch (err) {
      console.error(`  ❌ Batch ${batchNum} exception:`, err.message);
      totalFailed += batch.length;
      errors.push({ batch: batchNum, error: err.message });
    }

    if (onBatchComplete) {
      onBatchComplete(batchNum, batches.length);
    }

    // Rate limit delay (skip after last batch)
    if (i < batches.length - 1) {
      await sleep(DELAY_BETWEEN_BATCHES_MS);
    }
  }

  return { sent: totalSent, failed: totalFailed, errors };
}

module.exports = {
  sendInBatches,
  BATCH_SIZE,
};
