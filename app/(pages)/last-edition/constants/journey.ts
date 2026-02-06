import { s } from "framer-motion/client";

export type JourneyItem = {
  id: string;
  title: string;
  description: string;
  image?: string; // optional
  stats?: {
    value: string;
    label: string;
  }[];
};

export const JOURNEY_BLOCKS: JourneyItem[] = [
  {
    id: "origins",
    title: "ORIGINS OF AMBITION",
    description:
      "During JEE prep, Piyush Kumar discovered MIT integration bees on YouTube. Mathematics as sport. The seed lay dormant through IIT Guwahati until it demanded existence - India needed its own mathematical arena.",
    image: "/journey/origins.jpeg",
  },
  {
    id: "scale",
    title: "MARCH 30TH: FIRST CONTACT",
    description:
      "Across premier institutions, students faced 45 minutes of mathematical combat. 15 questions. Negative marking. IIT Guwahati led with 423 warriors. First and second-years dominated—reflexes sharp from JEE conditioning. The guillotine fell precisely.",
    image: "/journey/scale.png",
    stats: [
      { value: "3,112", label: "STUDENTS REGISTERED" },
      { value: "304", label: "SURVIVORS ADVANCING TO ROUND 2" },
      { value: "523", label: "PARTICIPANTS FROM IIT BOMBAY ALONE" },
    ],
  },
  {
    id: "community",
    title: "April 18-20: Campus Warfare",
    description:
      "Randomized portals. Timed knockout rounds. Live leaderboards transforming venues into pressure cookers. Solve correctly, advance—falter, spectate. Electrical Engineering dominated with 135 qualifiers. Twenty campuses crowned champions. All roads led to Mumbai.",
    image: "/journey/community.png",
    stats: [
      { value: "20", label: "CAMPUS CHAMPIONS CROWNED" },
      { value: "135", label: "ELECTRICAL ENGINEERING QUALIFIERS" },
      { value: "523", label: "SESSIONS OF RELENTLESS MATHEMATICAL COMBATS" },
    ],
  },
  {
    id: "legacy",
    title: "AUGUST AWAITED: THE GRAND FINALE",
    description:
      "IIT Bombay. Three days. Top 16 faced six olympiad problems across three hours testing proof-writing and conceptual depth. Progressive elimination: quarterfinals, semifinals, finals. CSE students comprised 60%+ of finalists. Mathematics transformed into exhibition sport.",
    image: "/journey/legacy.png",
    stats: [{ value: "20", label: "FINALISTS AT IIT BOMBAY" }],
  },

  {
    id: "numbers",
    title: "THE NUMBERS TELL STORIES",
    description:
      "Twenty premier institutions engaged. Years 1-2 dominated at 65%—mathematical muscle requires maintenance. CSE's advantage wasn't coincidental but structural: algorithmic thinking and integration share cognitive infrastructure. Geographic hunger transcends regional boundaries when platforms provide access.",
    image: "/journey/numbers.png",
    stats: [{ value: "₹22 LAKHS+", label: "PRIZES AWARDED" }],
  },
];
