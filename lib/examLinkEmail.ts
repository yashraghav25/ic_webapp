/**
 * Exam Link Email Module
 * Shared by the API route (automated) and the bulk script.
 * Renders and sends the exam-link email for a registration.
 */

import fs from "fs";
import path from "path";
import Handlebars from "handlebars";
import * as XLSX from "xlsx";

// ─── Types ───────────────────────────────────────────────────────────────────

interface CoordinatorData {
  original_name: string;
  coordinator_1_name: string;
  coordinator_1_email: string;
  coordinator_1_phone: string;
  coordinator_2_name: string;
  coordinator_2_email: string;
  coordinator_2_phone: string;
}

interface RegistrationData {
  fullName: string;
  email: string;
  applicationId: string;
  centre1: string;
  track1: string;
  track2: string;
  track3: string;
}

// ─── Center Name Normalization ───────────────────────────────────────────────

function normalizeCenterName(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/⭐/g, "★")
    .replace(/[\r\n]+/g, "")
    .replace(/\s+/g, " ")
    .replace(/[–—]/g, "-")
    .trim()
    .toLowerCase();
}

const CENTER_ALIASES: Record<string, string> = {
  "iit dhanbad": "iit ism dhanbad - jharkhand",
  "iit ism dhanbad": "iit ism dhanbad - jharkhand",
  "iit bombay": "iit bombay - maharashtra",
  "iit tirupati - andhra pradesh": "indian institute of technology tirupati",
  "iit kanpur": "iit kanpur - uttar pradesh",
  "iit guwahati": "iit guwahati - assam",
  "iit indore": "iit indore - madhya pradesh",
  "iiit bangalore": "iiit bangalore - karnataka",
};

// ─── Singleton: Center Map ───────────────────────────────────────────────────

let _centerMap: Map<string, CoordinatorData> | null = null;

function getCenterMap(): Map<string, CoordinatorData> {
  if (_centerMap) return _centerMap;

  const filePath = path.resolve(process.cwd(), "public/centers.xlsx");
  const wb = XLSX.readFile(filePath);
  const ws = wb.Sheets[wb.SheetNames[0]];
  const raw = XLSX.utils.sheet_to_json<Record<string, any>>(ws);

  _centerMap = new Map();

  for (const row of raw) {
    const rawName = (row["Institute Name"] || "").toString().trim();
    const normalizedKey = normalizeCenterName(rawName);
    if (!normalizedKey) continue;

    _centerMap.set(normalizedKey, {
      original_name: rawName,
      coordinator_1_name: (row["Primary Point of Contact (POC) Name"] || "").toString().trim(),
      coordinator_1_email: (row["Email of Primary POC"] || "").toString().trim(),
      coordinator_1_phone: (row["Phone Number of Primary POC"] || "").toString().trim(),
      coordinator_2_name: (row["Secondary Point of Contact (Backup) Name"] || "").toString().trim(),
      coordinator_2_email: (row["Email of Secondary POC"] || "").toString().trim(),
      coordinator_2_phone: (row["Phone Number of Secondary POC"] || "").toString().trim(),
    });
  }

  return _centerMap;
}

function lookupCenter(rawCenterName: string): CoordinatorData | null {
  const centerMap = getCenterMap();
  const normalizedKey = normalizeCenterName(rawCenterName);
  if (!normalizedKey) return null;

  if (centerMap.has(normalizedKey)) return centerMap.get(normalizedKey)!;
  if (CENTER_ALIASES[normalizedKey] && centerMap.has(CENTER_ALIASES[normalizedKey])) {
    return centerMap.get(CENTER_ALIASES[normalizedKey])!;
  }

  for (const [key, value] of centerMap.entries()) {
    if (key.includes(normalizedKey) || normalizedKey.includes(key)) {
      return value;
    }
  }

  return null;
}

// ─── Singleton: Template ─────────────────────────────────────────────────────

let _compiledTemplate: HandlebarsTemplateDelegate | null = null;

function getCompiledTemplate(): HandlebarsTemplateDelegate {
  if (_compiledTemplate) return _compiledTemplate;

  const filePath = path.resolve(process.cwd(), "templates/test-link-mail.html");
  const htmlSource = fs.readFileSync(filePath, "utf-8");
  _compiledTemplate = Handlebars.compile(htmlSource);
  return _compiledTemplate;
}

// ─── Generate Username ───────────────────────────────────────────────────────

/**
 * Generate a username from the full name.
 * Takes the first word and lowercases it.
 */
export function generateUsername(fullName: string): string {
  const firstName = (fullName || "").trim().split(/\s+/)[0] || "";
  return firstName.toLowerCase();
}

// ─── Send Exam Link Email ────────────────────────────────────────────────────

/**
 * Send the exam-link email for a registration.
 * Returns { sent: boolean, reason?: string }
 */
export async function sendExamLinkEmail(
  registration: RegistrationData,
  username: string
): Promise<{ sent: boolean; reason?: string }> {
  try {
    const coordData = lookupCenter(registration.centre1 || "");
    if (!coordData) {
      return { sent: false, reason: `Center not found: "${registration.centre1}"` };
    }

    const template = getCompiledTemplate();

    const data = {
      name: (registration.fullName || "").trim(),
      email: (registration.email || "").trim(),
      applicationId: (registration.applicationId || "").trim(),
      center_name: (registration.centre1 || "").trim(),
      track1: (registration.track1 || "").trim(),
      track2: (registration.track2 || "").trim(),
      track3: (registration.track3 || "").trim(),
      username: username,
      coordinator_1_name: coordData.coordinator_1_name,
      coordinator_1_email: coordData.coordinator_1_email,
      coordinator_1_phone: coordData.coordinator_1_phone,
      coordinator_2_name: coordData.coordinator_2_name,
      coordinator_2_email: coordData.coordinator_2_email,
      coordinator_2_phone: coordData.coordinator_2_phone,
    };

    // Validate all required fields
    const requiredFields = [
      "name", "email", "applicationId", "center_name",
      "track1", "track2", "track3", "username",
      "coordinator_1_name", "coordinator_1_email", "coordinator_1_phone",
      "coordinator_2_name", "coordinator_2_email", "coordinator_2_phone",
    ];
    const missing = requiredFields.filter(
      (f) => !data[f as keyof typeof data] || String(data[f as keyof typeof data]).trim() === ""
    );
    if (missing.length > 0) {
      return { sent: false, reason: `Missing fields: ${missing.join(", ")}` };
    }

    const renderedHTML = template(data);

    if (renderedHTML.includes("{{") || renderedHTML.includes("undefined")) {
      return { sent: false, reason: "Template rendering failed — unresolved placeholders" };
    }

    // Send via Resend
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: "Integral Cup <admin@stemvibe.org>",
      to: [registration.email],
      subject: "Integral Cup 2026 – Your Exam Link & Login Credentials",
      html: renderedHTML,
    });

    return { sent: true };
  } catch (err: any) {
    return { sent: false, reason: err.message || "Unknown error" };
  }
}
