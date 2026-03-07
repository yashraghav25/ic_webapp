export type ExamCentreZone = {
  zone: string;
  colleges: string[];
};

export const EXAM_CENTRES: ExamCentreZone[] = [
  {
    zone: "North India",
    colleges: [
      "IIT Delhi – New Delhi ",
      "IIT Roorkee – Uttarakhand",
      "IIT Ropar – Punjab",
      "IIT Jodhpur – Rajasthan",
      "IIIT Delhi – New Delhi",
      "BITS Pilani – Rajasthan ",
      "IIT BHU Varanasi – Uttar Pradesh ",
      "IIT Kanpur – Uttar Pradesh",
    ],
  },
  {
    zone: "East India",
    colleges: [
      "IIT Kharagpur – West Bengal ",
      "IIT Bhubaneswar – Odisha",
      "IIT Patna – Bihar",
      "ISI Kolkata – West Bengal ",
      "IIT ISM Dhanbad – Jharkhand",
    ],
  },
  {
    zone: "West India",
    colleges: [
      "IIT Bombay – Maharashtra",
      "IIT Gandhinagar – Gujarat ",
      "BITS Goa – Goa ",
    ],
  },
  {
    zone: "South India",
    colleges: [
      
      "BITS Hyderabad – Telangana",
      "IIT Madras – Tamil Nadu ",
      "IIT Hyderabad – Telangana",
      "IIT Tirupati – Andhra Pradesh",
      "IISc Bangalore – Karnataka ",
      "ISI Bangalore – Karnataka ",
      "IIIT Bangalore - Karnataka"
    ],
  },
  {
    zone: "Central India",
    colleges: [
      "IIT Indore – Madhya Pradesh",
      "IIT Bhilai - Chattisgarh"
    ],
  },
  {
    zone: "Northeast India",
    colleges: [
      "IIT Guwahati – Assam",
    ],
  }
];
