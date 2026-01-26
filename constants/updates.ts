export type UpdateItem = {
  id: number;
  type: "video" | "blog";
  date: string;
  title: string;
  description: string;
  image?: string; // only for videos
  link: string;
};

export const UPDATES: UpdateItem[] = [
  {
    id: 1,
    type: "video",
    date: "25.01.2026, SUN",
    title: "The Grand Finale: IIT Bombay Chronicles",
    description:
      "Where 20 minds clashed over integrals, proofs unfolded in real time, and mathematics became spectacle. Watch the 2025 finale - where logic met intensity on India's brightest stage. Every problem a battle. Every solution a victory. This is where mathematical excellence was forged under pressure, where the nation's brightest converged, and where one champion emerged from the crucible of pure thought.",
    image: "/video-thumb-placeholder.png", 
    link: "/videos/1",
  },

  {
    id: 2,
    type: "blog",
    date: "30.11.2025, MON",
    title: "The Integral Cup Hits National Headlines",
    description:
      "From campus whispers to nationwide coverage - 3,112 solvers, one champion. The press noticed. Social media erupted. Mathematics made noise. What started as a vision became a movement. Major publications covered the intensity. Feeds flooded with problem-solving brilliance. The nation watched as undergraduates rewrote what competitive mathematics could be in India.",
    link: "/blogs/1",
  },
  {
    id: 3,
    type: "blog",
    date: "13.09.2025, SAT",
    title: "Optiver Joins the Circuit",
    description:
      "Global quant leaders enter the arena. Optiver sponsors 2025 - where talent meets opportunity, and every solution opens doors. The world's sharpest trading minds recognize what we've built: a pipeline from mathematical mastery to quantitative excellence. Their support fuels the next generation of problem solvers who'll shape markets, algorithms, and the future of computational thinking.",
    link: "/blogs/2",
  },
  {
    id: 4,
    type: "blog",
    date: "11.12.2025, THU",
    title: "STEMvibe Powers Inter IIT Tech Meet",
    description:
      "Beyond The Integral Cup: STEMvibe sponsors India's premier tech olympiad, fueling innovation across disciplines. One mission - discover brilliance. From mathematics to engineering, from algorithms to design, we're building ecosystems where exceptional minds collide, collaborate, and create. The Integral Cup is one front. Inter IIT Tech Meet is another. The goal remains constant: find India's best.",
    link: "/blogs/3",
  },
  {
    id: 5,
    type: "blog",
    date: "05.01.2026, MON",
    title: "STEMvibe AIMO: Chasing the $10M Prize",
    description:
      "Our team enters the AI Mathematical Olympiad arena. Human intuition × machine precision = the future of problem-solving. Can artificial intelligence crack olympiad-level mathematics? We're in the race—building systems that don't just compute, but reason, prove, and discover. This isn't about replacing mathematicians. It's about amplifying human brilliance with computational power. The frontier awaits.",
    link: "/blogs/4",
  },
];
