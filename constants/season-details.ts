export const SEASONS = {
  1: {
    label: "SEASON 1",
    steps: [
      {
        id: "registration",
        label: "REGISTRATION",
        title: "Registration & Selection",
        description:
          "Choose 3 of 4 tracks per season. Assign priorities. Strategy begins before the first problem.",
      },
      {
        id: "round1",
        label: "ROUND 1",
        title: "Round 1: Offline Preliminaries",
        description: "10,000+ compete. 6 hours across 3 tracks. Gaussian scoring levels the field. Top 400 advance.",
      },
      {
        id: "round2",
        label: "ROUND 2",
        title: "Round 2: Online Olympiad",
        description: "4 hours. Open-book intensity. Resources unlimited - creativity required. Top 40 emerge.",
      },
      {
        id: "round3",
        label: "ROUND 3",
        title: "Round 3: Grand Finale",
        description: "2 days. Speed rounds, proof challenges, mathematical discourse. Champions crowned.",
      },
    ],
  },

  2: {
    label: "SEASON 2",
    steps: [
      {
        id: "registration",
        label: "REGISTRATION",
        title: "Season 2 Registration",
        description: "Register to participate in Season 2 of the competition.",
      },
      {
        id: "round1",
        label: "ROUND 1",
        title: "Round 1",
        description: "Season 2 qualification round.",
      },
      {
        id: "round2",
        label: "ROUND 2",
        title: "Round 2",
        description: "Advanced problem solving round.",
      },
      {
        id: "round3",
        label: "ROUND 3",
        title: "Round 3",
        description: "Season 2 finals.",
      },
    ],
  },
} as const;
