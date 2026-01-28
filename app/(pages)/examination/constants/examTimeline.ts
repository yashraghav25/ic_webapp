export const EXAM_TIMELINE = {
  season1: {
    title: "in Season 1",
    description:
      "Three escalating stages test speed, depth, and creativity across Integration & Analysis, Linear Algebra & Optimization, Probability & Statistics, and Game Theory. Choose 3 tracks. Rank strategically. Advance through elimination, where only mathematical excellence survives.",
    rounds: [
      {
        id: "round1",
        label: "Round 1",
        title: "Offline Preliminary Exam",
        date: "15th March",
        points: [
          "6 hour exam",
          "Choose any 2 tracks out of 4",
          "Multiple choice + descriptive problems",
          "All registered candidates can participate",
        ],
        whatToExpect:
          "Six hours. Three chosen tracks. Thirty problems total. Mixed-format questions test computational speed and conceptual understanding across your selected domains. Gaussian scoring normalizes difficulty—converting raw scores to Z-scores ensures fairness across tracks. Your strategic priority weighting (3:2:1) amplifies your strongest domain while rewarding consistency. The top 400 by weighted final score advance.",
        medium: "Conducted offline simultaneously at 30+ premier institutions",
      },
      {
        id: "round2",
        label: "Round 2",
        title: "Online Open-Book Olympiad",
        date: "21 and 22nd March 2026",
        points: [
          "4 hour exam",
          "6 comprehensive problems across tracks",
          "Long-form proof-based problems",
          "Top 200–300 candidates from Round 1",
        ],
        whatToExpect:
          "Four continuous hours. Six comprehensive proof-based problems spanning every track. Open-book format rewards depth over memorization—textbooks, notes, references, AI tools permitted. Only human collaboration forbidden. Secure proctored platform with identity verification ensures integrity. Problems demand rigorous reasoning, elegant proof construction, and deep mathematical maturity. Top 40 by raw score advance to the finale.",
        medium: "Secure online proctoring with identity verification",
      },
      {
        id: "round3",
        label: "Round 3",
        title: "The Grand Finale (2-Day In-Person Event)",
        date: "13th and 14th April",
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
          "Multi-component assessment across two intensive days. Speed rounds test rapid problem-solving reflexes. Proof-writing challenges demand mathematical elegance under pressure. Presentations evaluate your ability to communicate complex reasoning. Discussion rounds probe conceptual depth. The finale separates computational skill from true mathematical creativity. Champions emerge",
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
