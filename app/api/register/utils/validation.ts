/**
 * Server-side validation utilities for registration
 */

export interface RegistrationData {
  // Step 2: Personal
  fullName: string;
  gender: string;
  email: string;
  phone: string;
  whatsapp: boolean | null;
  photo: string | null;

  // Step 3: Academic
  institute: string;
  degree: string;
  branch: string;
  yearOfStudy: string;
  gradYear: string;
  cpi: string;
  rollNumber: string;
  resume: string | null;

  // Step 4: Track
  track1: string;
  track2: string;
  track3: string;

  // Step 5: Centre
  centre1: string;
  centre2: string;
  centre3: string;

  // Step 6: Extra (optional)
  mathCompetitions?: string;
  mathResearch?: string;
  mathPublications?: string;
  academicHonors?: string;
  competitionRankings?: string;
  otherAchievements?: string;
  careerInterest?: string;
  dreamRole?: string;
  reasonForCompeting?: string;
  extraInfo?: string;

  // Step 7: Consent
  consents?: boolean[];
  consent?: boolean;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone);
}

function validateURL(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function validateRegistration(data: RegistrationData): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Step 2: Personal Information
  if (!data.fullName?.trim()) {
    errors.push("Full name is required");
  }
  if (!data.gender?.trim()) {
    errors.push("Gender is required");
  }
  if (!data.email?.trim()) {
    errors.push("Email is required");
  } else if (!validateEmail(data.email)) {
    errors.push("Invalid email format");
  }
  if (!data.phone?.trim()) {
    errors.push("Phone number is required");
  } else if (!validatePhone(data.phone)) {
    errors.push("Invalid phone number format (must be 10 digits starting with 6-9)");
  }
  if (data.whatsapp === null || data.whatsapp === undefined) {
    errors.push("WhatsApp availability is required");
  }
  if (!data.photo?.trim()) {
    errors.push("Profile photo is required");
  } else if (!validateURL(data.photo)) {
    errors.push("Invalid photo URL");
  }

  // Step 3: Academic Information
  if (!data.institute?.trim()) {
    errors.push("Institute name is required");
  }
  if (!data.degree?.trim()) {
    errors.push("Degree program is required");
  }
  if (!data.branch?.trim()) {
    errors.push("Branch/Major is required");
  }
  if (!data.yearOfStudy?.trim()) {
    errors.push("Year of study is required");
  }
  if (!data.gradYear?.trim()) {
    errors.push("Graduation year is required");
  }
  if (!data.cpi?.trim()) {
    errors.push("CPI/CGPA is required");
  }
  if (!data.rollNumber?.trim()) {
    errors.push("Roll number is required");
  }
  if (!data.resume?.trim()) {
    errors.push("Resume is required");
  } else if (!validateURL(data.resume)) {
    errors.push("Invalid resume URL");
  }

  // Step 4: Track Selection
  if (!data.track1?.trim()) {
    errors.push("First track selection is required");
  }
  if (!data.track2?.trim()) {
    errors.push("Second track selection is required");
  }
  if (!data.track3?.trim()) {
    errors.push("Third track selection is required");
  }

  // Step 5: Centre Selection
  if (!data.centre1?.trim()) {
    errors.push("First centre preference is required");
  }
  if (!data.centre2?.trim()) {
    errors.push("Second centre preference is required");
  }
  if (!data.centre3?.trim()) {
    errors.push("Third centre preference is required");
  }
  
  // Ensure all centres are unique
  if (data.centre1 && data.centre2 && data.centre3) {
    const centres = [data.centre1, data.centre2, data.centre3];
    const uniqueCentres = new Set(centres);
    if (uniqueCentres.size !== 3) {
      errors.push("All three centre preferences must be different");
    }
  }

  // Step 7: Consent
  const consentValue = data.consent ?? (data.consents?.every((c) => c === true) ?? false);
  if (!consentValue) {
    errors.push("All consent checkboxes must be checked");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
