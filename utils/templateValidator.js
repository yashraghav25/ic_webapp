/**
 * Template Validator Utility
 * Validates rendered HTML to ensure no unresolved placeholders remain.
 */

const Handlebars = require("handlebars");
const fs = require("fs");
const path = require("path");

// All required placeholder fields that must be present and non-empty
const REQUIRED_FIELDS = [
  "name",
  "email",
  "applicationId",
  "center_name",
  "track1",
  "track2",
  "track3",
  "coordinator_1_name",
  "coordinator_1_email",
  "coordinator_1_phone",
  "coordinator_2_name",
  "coordinator_2_email",
  "coordinator_2_phone",
  "whatsapp_group_link",
];

/**
 * Load and compile the Handlebars template from file.
 * Template is compiled ONCE and reused — never mutated.
 */
function loadTemplate(filePath) {
  const absPath = path.resolve(filePath);
  const htmlSource = fs.readFileSync(absPath, "utf-8");
  return Handlebars.compile(htmlSource);
}

/**
 * Validate that all required fields are present and non-empty.
 * @param {object} data
 * @param {string[]} extraFields - additional fields to require beyond REQUIRED_FIELDS
 * Returns { valid: boolean, missingFields: string[] }
 */
function validateData(data, extraFields = []) {
  const missingFields = [];
  const allFields = [...REQUIRED_FIELDS, ...extraFields];

  for (const field of allFields) {
    const value = data[field];
    if (value === undefined || value === null || String(value).trim() === "") {
      missingFields.push(field);
    }
  }

  return {
    valid: missingFields.length === 0,
    missingFields,
  };
}

/**
 * Validate rendered HTML for unresolved placeholders or "undefined" strings.
 * Returns { valid: boolean, reasons: string[] }
 */
function validateRenderedHTML(html) {
  const reasons = [];

  // Check for unresolved Handlebars placeholders
  if (html.includes("{{")) {
    reasons.push("Rendered HTML contains unresolved '{{' placeholder(s)");
  }

  // Check for literal "undefined" in rendered output
  if (html.includes("undefined")) {
    reasons.push("Rendered HTML contains 'undefined' string");
  }

  return {
    valid: reasons.length === 0,
    reasons,
  };
}

/**
 * Full pipeline: validate data → render template → validate output.
 * @param {Function} compiledTemplate
 * @param {object} data
 * @param {string[]} extraFields - additional required fields (e.g. ["venue"])
 * Returns { success: boolean, html: string|null, reason: string|null }
 */
function renderAndValidate(compiledTemplate, data, extraFields = []) {
  // Step 1: Pre-render data validation
  const dataCheck = validateData(data, extraFields);
  if (!dataCheck.valid) {
    return {
      success: false,
      html: null,
      reason: `Missing fields: ${dataCheck.missingFields.join(", ")}`,
    };
  }

  // Step 2: Render the template
  const renderedHTML = compiledTemplate(data);

  // Step 3: Post-render HTML validation
  const htmlCheck = validateRenderedHTML(renderedHTML);
  if (!htmlCheck.valid) {
    return {
      success: false,
      html: null,
      reason: htmlCheck.reasons.join("; "),
    };
  }

  return {
    success: true,
    html: renderedHTML,
    reason: null,
  };
}

module.exports = {
  loadTemplate,
  validateData,
  validateRenderedHTML,
  renderAndValidate,
  REQUIRED_FIELDS,
};
