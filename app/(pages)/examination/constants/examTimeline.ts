export const EXAM_TIMELINE = {
  season1: {
    title: "Rounds in Season 1",
    description:
      "Season 1 consists of three rounds, with the first two rounds leading to the final Grand Finale.",
    rounds: [
      {
        id: "round1",
        label: "Round 1",
        title: "Offline Preliminary Exam",
        date: "February 28, 2026",
        points: [
          "6 hour exam",
          "Choose any 2 tracks out of 4",
          "Multiple choice + descriptive problems",
          "All registered candidates can participate",
        ],
        whatToExpect:
          "This is where speed meets accuracy. You'll face 20-30 problems per track covering fundamental to intermediate concepts. Questions are designed to filter those who truly understand the mathematics, not just those who've memorized formulas.",
        medium: "Conducted offline simultaneously at 30+ premier institutions",
      },
      {
        id: "round2",
        label: "Round 2",
        title: "Online Open-Book Olympiad",
        date: "Late March 2026",
        points: [
          "4 hour exam",
          "6 comprehensive problems across tracks",
          "Long-form proof-based problems",
          "Top 200–300 candidates from Round 1",
        ],
        whatToExpect:
          " This is where depth matters. Each problem will require rigorous mathematical reasoning,elegant proofs, and creative problem-solving. These aren't just questions—they're mathematical journeys.",
        medium: "Secure online proctoring with identity verification",
      },
      {
        id: "round3",
        label: "Round 3",
        title: "The Grand Finale (2-Day In-Person Event)",
        date: "April 2026",
        points: [
          "2 days of intensive mathematical challenges",
          "Top 40 finalists",
          "Multiple components",
        ],
        subPoints: [
          "Speed rounds: Quick thinking under pressure",
          "Proof presentations: Defend your mathematical reasoning",
          "Collaborative challenges: Team-based problem solving",
          "Grand challenge: The ultimate mathematical test",
        ],
        whatToExpect:
          "Beyond competition—this is a celebration of mathematics. Network with fellow finalists, interactwith industry sponsors, attend expert talks, and compete for life-changing prizes including research internships,cash awards, and invitations to the exclusive Vedanta Ganita Samanvaya winter camp",
        medium: "Premier venue (to be announced)",
      },
    ],
  },

  season2: {
    title: "Rounds in Season 2",
    description:
      "Season 2 follows an advanced progression designed for higher difficulty and depth.",
    rounds: [],
  },
};
