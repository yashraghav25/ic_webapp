import {
  REGISTRATION_PATH,
  ROUND1_PATH,
  ROUND2_PATH,
  ROUND3_PATH,
} from "./curves";

export const SEASONS = {
  season1: {
    steps: [
      {
        id: "registration",
        label: "REGISTRATION",
        path: REGISTRATION_PATH,
        peak: { x: 0.2, y: 0.25 },
        title: "Registration",
        description:
          "Register on the website to participate in Season 1 and secure your place.",
      },
      {
        id: "round1",
        label: "ROUND 1",
        path: ROUND1_PATH,
        peak: { x: 0.42, y: 0.55 },
        title: "Round 1",
        description: "Foundational problem-solving round.",
      },
      {
        id: "round2",
        label: "ROUND 2",
        path: ROUND2_PATH,
        peak: { x: 0.62, y: 0.35 },
        title: "Round 2",
        description: "Advanced problem solving round.",
      },
      {
        id: "round3",
        label: "ROUND 3",
        path: ROUND3_PATH,
        peak: { x: 0.82, y: 0.55 },
        title: "Round 3",
        description: "Final challenge round.",
      },
    ],
  },
};
