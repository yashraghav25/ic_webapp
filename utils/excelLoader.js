/**
 * Excel Loader Utility
 * Loads registrations and centers data from XLSX files.
 * Builds a normalized center lookup map.
 */

const XLSX = require("xlsx");
const path = require("path");

/**
 * Normalize a center name for fuzzy matching:
 * - Replace ⭐ emoji with ★
 * - Trim whitespace and newlines
 * - Normalize dashes (en-dash – and regular dash -)
 * - Collapse multiple spaces
 * - Lowercase for comparison
 */
function normalizeCenterName(raw) {
  if (!raw || typeof raw !== "string") return "";
  return raw
    .replace(/⭐/g, "★")        // emoji star → text star
    .replace(/[\r\n]+/g, "")    // strip newlines
    .replace(/\s+/g, " ")       // collapse whitespace
    .replace(/[–—]/g, "-")      // en-dash / em-dash → hyphen
    .trim()
    .toLowerCase();
}

/**
 * Load registrations from XLSX.
 * Returns array of user objects with standardized field names.
 */
function loadRegistrations(filePath) {
  const absPath = path.resolve(filePath);
  const wb = XLSX.readFile(absPath);
  const ws = wb.Sheets[wb.SheetNames[0]];
  const raw = XLSX.utils.sheet_to_json(ws);

  return raw.map((row) => ({
    name: (row.fullName || "").toString().trim(),
    email: (row.email || "").toString().trim(),
    applicationId: (row.applicationId || "").toString().trim(),
    center_name: (row.centre1 || "").toString().trim(),
    track1: (row.track1 || "").toString().trim(),
    track2: (row.track2 || "").toString().trim(),
    track3: (row.track3 || "").toString().trim(),
    // Raw centre1 preserved for normalization
    _rawCentre1: (row.centre1 || "").toString(),
  }));
}

/**
 * Load centers from XLSX.
 * Returns a Map keyed by normalized center name → coordinator details.
 */
function loadCenterMap(filePath) {
  const absPath = path.resolve(filePath);
  const wb = XLSX.readFile(absPath);
  const ws = wb.Sheets[wb.SheetNames[0]];
  const raw = XLSX.utils.sheet_to_json(ws);

  const centerMap = new Map();

  for (const row of raw) {
    const rawName = (row["Institute Name"] || "").toString().trim();
    const normalizedKey = normalizeCenterName(rawName);

    if (!normalizedKey) continue;

    const entry = {
      original_name: rawName,
      coordinator_1_name: (row["Primary Point of Contact (POC) Name"] || "").toString().trim(),
      coordinator_1_email: (row["Email of Primary POC"] || "").toString().trim(),
      coordinator_1_phone: (row["Phone Number of Primary POC"] || "").toString().trim(),
      coordinator_2_name: (row["Secondary Point of Contact (Backup) Name"] || "").toString().trim(),
      coordinator_2_email: (row["Email of Secondary POC"] || "").toString().trim(),
      coordinator_2_phone: (row["Phone Number of Secondary POC"] || "").toString().trim(),
    };

    centerMap.set(normalizedKey, entry);
  }

  return centerMap;
}

/**
 * Manual alias map for known center name discrepancies.
 * Keys are normalized forms of user-side center names.
 * Values are normalized forms of the canonical center name in centers.xlsx.
 */
const CENTER_ALIASES = {
  "iit dhanbad": "iit ism dhanbad - jharkhand",
  "iit ism dhanbad": "iit ism dhanbad - jharkhand",
  "iit bombay": "iit bombay - maharashtra",
  "iit tirupati - andhra pradesh": "indian institute of technology tirupati",
  "iit kanpur": "iit kanpur - uttar pradesh",
  "iit guwahati": "iit guwahati - assam",
  "iit indore": "iit indore - madhya pradesh",
  "iiit bangalore": "iiit bangalore - karnataka",
};

/**
 * Look up center coordinator data using normalized matching.
 * Returns coordinator data or null if not found.
 */
function lookupCenter(centerMap, rawCenterName) {
  const normalizedKey = normalizeCenterName(rawCenterName);
  if (!normalizedKey) return null;

  // Direct lookup
  if (centerMap.has(normalizedKey)) {
    return centerMap.get(normalizedKey);
  }

  // Manual alias lookup
  if (CENTER_ALIASES[normalizedKey] && centerMap.has(CENTER_ALIASES[normalizedKey])) {
    return centerMap.get(CENTER_ALIASES[normalizedKey]);
  }

  // Fuzzy fallback: check if any key contains the normalized input or vice versa
  for (const [key, value] of centerMap.entries()) {
    if (key.includes(normalizedKey) || normalizedKey.includes(key)) {
      return value;
    }
  }

  return null;
}

module.exports = {
  loadRegistrations,
  loadCenterMap,
  lookupCenter,
  normalizeCenterName,
};
