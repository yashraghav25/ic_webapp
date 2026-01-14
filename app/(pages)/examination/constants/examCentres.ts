export type ExamCentreZone = {
  zone: string;
  colleges: string[];
};

export const EXAM_CENTRES: ExamCentreZone[] = [
  {
    zone: "North India",
    colleges: [
      "IIT Roorkee – Uttarakhand",
      "Chandigarh University – Punjab",
      "IIT Ropar – Punjab",
      "IIT Jodhpur – Rajasthan",
      "BITS Pilani – Rajasthan",
    ],
  },
  {
    zone: "South India",
    colleges: [
      "IIT Madras – Tamil Nadu",
      "CMI Chennai – Tamil Nadu",
      "IMSc Chennai – Tamil Nadu",
      "GITAM Visakhapatnam – Andhra Pradesh",
      "IIT Tirupati – Andhra Pradesh",
      "IIT Hyderabad – Telangana",
      "IISc Bangalore – Karnataka",
      "ISI Bangalore – Karnataka",
      "BITS Hyderabad – Telangana",
    ],
  },
  {
    zone: "Central India",
    colleges: [
      "IIT Indore – Madhya Pradesh",
      "IIT BHU Varanasi – Uttar Pradesh",
      "IIT Kanpur – Uttar Pradesh",
      "IIT Delhi – New Delhi",
      "IIIT Delhi - New Delhi"
    ],
  },
  {
    zone: "East India",
    colleges: [
      "IIT Kharagpur – West Bengal",
      "IIT Bhubaneswar – Odisha",
      "IIT Patna – Bihar",
      "ISI Kolkata – West Bengal",
      "IIT Guwahati – Assam",
      "IIT ISM Dhanbad – Jharkhand",
    ],
  },
  {
    zone: "West India",
    colleges: [
      "IIT Bombay – Maharashtra",
      "IIT Gandhinagar – Gujarat",
      "BITS Goa – Goa",
    ],
  },
];
