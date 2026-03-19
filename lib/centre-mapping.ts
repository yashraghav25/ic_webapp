
export const CENTRE_MAPPING: Record<string, string> = {
  "bits-goa": "BITS Goa – Goa ★",
  "bits-hyderabad": "BITS Hyderabad – Telangana",
  "bits-pilani": "BITS Pilani – Rajasthan ",
  "iiit-bangalore": "IIIT Bangalore - Karnataka",
  "iiit-delhi": "IIIT Delhi – New Delhi",
  "iisc-bangalore": "IISc Bangalore – Karnataka ★",
  "iit-bhilai": "IIT Bhilai - Chattisgarh",
  "iit-bhu": "IIT BHU Varanasi – Uttar Pradesh ★",
  "iit-bhubaneshwar": "IIT Bhubaneswar – Odisha",
  "iit-bombay": "IIT Bombay – Maharashtra",
  "iit-delhi": "IIT Delhi – New Delhi ★",
  "iit-dhanbad": "IIT ISM Dhanbad – Jharkhand",
  "iit-gandhinagar": "IIT Gandhinagar – Gujarat ★",
  "iit-guwahati": "IIT Guwahati – Assam",
  "iit-hyderabad": "IIT Hyderabad – Telangana",
  "iit-indore": "IIT Indore – Madhya Pradesh",
  "iit-jodhpur": "IIT Jodhpur – Rajasthan",
  "iit-kanpur": "IIT Kanpur – Uttar Pradesh",
  "iit-kharagpur": "IIT Kharagpur – West Bengal ★",
  "iit-madras": "IIT Madras – Tamil Nadu ★",
  "iit-patna": "IIT Patna – Bihar",
  "iit-roorkee": "IIT Roorkee – Uttarakhand",
  "iit-ropar": "IIT Ropar – Punjab",
  "iit-tirupati": "IIT Tirupati – Andhra Pradesh",
  "isi-bangalore": "ISI Bangalore – Karnataka ★",
  "isi-kolkata": "ISI Kolkata – West Bengal ★",
};

export function getCentreNameFromSlug(slug: string): string | undefined {
  return CENTRE_MAPPING[slug];
}
