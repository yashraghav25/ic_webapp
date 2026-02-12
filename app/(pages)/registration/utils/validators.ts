import { FormData } from "../context/RegistrationContext";

/**
 * Validates email format
 */
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validates phone number (10 digits, starting with 6-9)
 */
export function validatePhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone);
}

/**
 * Validates Step 2 (Personal Information)
 * All fields are required: fullName, gender, email, phone, whatsapp, photo
 */
export function validateStep2(data: FormData): boolean {
  return (
    Boolean(data.fullName?.trim()) &&
    Boolean(data.gender?.trim()) &&
    Boolean(data.email?.trim()) &&
    validateEmail(data.email) &&
    Boolean(data.phone?.trim()) &&
    validatePhone(data.phone) &&
    data.whatsapp !== null &&
    Boolean(data.photo)
  );
}

/**
 * Validates Step 3 (Academic Information)
 * All fields are required
 */
export function validateStep3(data: FormData): boolean {
  return (
    Boolean(data.institute?.trim()) &&
    Boolean(data.degree?.trim()) &&
    Boolean(data.branch?.trim()) &&
    Boolean(data.yearOfStudy?.trim()) &&
    Boolean(data.gradYear?.trim()) &&
    Boolean(data.cpi?.trim()) &&
    Boolean(data.rollNumber?.trim()) &&
    Boolean(data.resume)
  );
}

/**
 * Validates Step 4 (Track Selection)
 * All three tracks must be selected
 */
export function validateStep4(data: FormData): boolean {
  return (
    Boolean(data.track1?.trim()) &&
    Boolean(data.track2?.trim()) &&
    Boolean(data.track3?.trim())
  );
}

/**
 * Validates Step 5 (Centre Selection)
 * All three centres must be selected and must be unique
 */
export function validateStep5(data: FormData): boolean {
  const hasAllCentres = Boolean(
    data.centre1?.trim() &&
    data.centre2?.trim() &&
    data.centre3?.trim()
  );
  
  if (!hasAllCentres) return false;
  
  // Ensure all centres are unique
  const centres = [data.centre1, data.centre2, data.centre3];
  const uniqueCentres = new Set(centres);
  return uniqueCentres.size === 3;
}

/**
 * Validates Step 6 (Extra Information)
 * This step is optional - always returns true
 */
export function validateStep6(_data: FormData): boolean {
  return true;
}

/**
 * Validates Step 7 (Consent)
 * All consent checkboxes must be checked
 */
export function validateStep7(consents: boolean[]): boolean {
  return consents.length > 0 && consents.every((c) => c === true);
}

/**
 * Get validation function for a specific step
 */
export function getStepValidator(step: number) {
  switch (step) {
    case 2:
      return validateStep2;
    case 3:
      return validateStep3;
    case 4:
      return validateStep4;
    case 5:
      return validateStep5;
    case 6:
      return validateStep6;
    default:
      return () => true;
  }
}

/**
 * Check if a step is valid
 */
export function isStepValid(
  step: number,
  data: FormData,
  consents?: boolean[]
): boolean {
  if (step === 7) {
    return consents ? validateStep7(consents) : false;
  }
  const validator = getStepValidator(step);
  return validator(data);
}
