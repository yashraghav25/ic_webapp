export type JuryMember = {
  name: string;
  institute: string;
  specialization: string;
  image: string;
};

export const CHIEF_ACADEMIC_ADVISORS: JuryMember[] = [
  {
    name: "Prof. Vikram Singh",
    institute: "IISc Bangalore",
    specialization: "Linear Algebra and Optimization",
    image: "/jury/vikram-singh.png",
  },
];

export const PROBLEM_SETTING_COMMITTEE: JuryMember[] = [
  {
    name: "Prof. Vikram Singh",
    institute: "IISc Bangalore",
    specialization: "Linear Algebra and Optimization",
    image: "/jury/vikram-singh.png",
  },
  {
    name: "Prof. Vikram Singh",
    institute: "IISc Bangalore",
    specialization: "Linear Algebra and Optimization",
    image: "/jury/vikram-singh.png",
  },
  {
    name: "Prof. Vikram Singh",
    institute: "IISc Bangalore",
    specialization: "Linear Algebra and Optimization",
    image: "/jury/vikram-singh.png",
  },
  {
    name: "Prof. Vikram Singh",
    institute: "IISc Bangalore",
    specialization: "Linear Algebra and Optimization",
    image: "/jury/vikram-singh.png",
  },
];

export const EVALUATION_PANEL = {
  count: "15+",
  title: "Professionals",
  description:
    "PhD mathematicians from IITs, IISc, ISI, CMI implementing double-blind evaluation",
};
