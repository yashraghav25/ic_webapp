export type Track = {
  id: string;
  season: "season1" | "season2";
  trackNumber: string;
  title: string;
  description: string;
  idealFor: string;
  topics: string[];
  samplePapers: {
    title: string;
    file: string; // pdf path
  }[];
  resources: string[];
  bgImage: string;
};

export const TRACKS: Track[] = [
  {
    id: "track-1",
    season: "season1",
    trackNumber: "TRACK 1",
    title: "REAL ANALYSIS & MEASURE THEORY",
    description:
      "Dive into the rigorous foundations of calculus and analysis...",
    idealFor:
      "Pure mathematics enthusiasts, those planning research in analysis...",
    topics: [
      "Sequences and Series",
      "Metric Spaces and Topological Concepts",
      "Continuity and Differentiability",
      "Riemann and Lebesgue Integration",
      "Measure Theory Fundamentals",
      "Convergence Theorems",
      "Function Spaces",
    ],
    samplePapers: [
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-1.pdf",
      },
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-2.pdf",
      },
    ],
    resources: [
      "Lorem ipsum dolor sit amet...",
      "Ut enim ad minim veniam...",
      "Duis aute irure dolor in reprehenderit...",
    ],
    bgImage: "/tracks/track-1-bg.png",
  },
  // Track 2,3,4... - currently placeholders
  {
    id: "track-2",
    season: "season1",
    trackNumber: "TRACK 2",
    title: "REAL ANALYSIS & MEASURE THEORY",
    description:
      "Dive into the rigorous foundations of calculus and analysis...",
    idealFor:
      "Pure mathematics enthusiasts, those planning research in analysis...",
    topics: [
      "Sequences and Series",
      "Metric Spaces and Topological Concepts",
      "Continuity and Differentiability",
      "Riemann and Lebesgue Integration",
      "Measure Theory Fundamentals",
      "Convergence Theorems",
      "Function Spaces",
    ],
    samplePapers: [
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-1.pdf",
      },
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-2.pdf",
      },
    ],
    resources: [
      "Lorem ipsum dolor sit amet...",
      "Ut enim ad minim veniam...",
      "Duis aute irure dolor in reprehenderit...",
    ],
    bgImage: "/tracks/track-1-bg.png",
  },
  {
    id: "track-3",
    season: "season1",
    trackNumber: "TRACK 3",
    title: "REAL ANALYSIS & MEASURE THEORY",
    description:
      "Dive into the rigorous foundations of calculus and analysis...",
    idealFor:
      "Pure mathematics enthusiasts, those planning research in analysis...",
    topics: [
      "Sequences and Series",
      "Metric Spaces and Topological Concepts",
      "Continuity and Differentiability",
      "Riemann and Lebesgue Integration",
      "Measure Theory Fundamentals",
      "Convergence Theorems",
      "Function Spaces",
    ],
    samplePapers: [
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-1.pdf",
      },
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-2.pdf",
      },
    ],
    resources: [
      "Lorem ipsum dolor sit amet...",
      "Ut enim ad minim veniam...",
      "Duis aute irure dolor in reprehenderit...",
    ],
    bgImage: "/tracks/track-1-bg.png",
  },
  {
    id: "track-4",
    season: "season1",
    trackNumber: "TRACK 4",
    title: "REAL ANALYSIS & MEASURE THEORY",
    description:
      "Dive into the rigorous foundations of calculus and analysis...",
    idealFor:
      "Pure mathematics enthusiasts, those planning research in analysis...",
    topics: [
      "Sequences and Series",
      "Metric Spaces and Topological Concepts",
      "Continuity and Differentiability",
      "Riemann and Lebesgue Integration",
      "Measure Theory Fundamentals",
      "Convergence Theorems",
      "Function Spaces",
    ],
    samplePapers: [
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-1.pdf",
      },
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-2.pdf",
      },
    ],
    resources: [
      "Lorem ipsum dolor sit amet...",
      "Ut enim ad minim veniam...",
      "Duis aute irure dolor in reprehenderit...",
    ],
    bgImage: "/tracks/track-1-bg.png",
  },
  {
    id: "track-5",
    season: "season2",
    trackNumber: "TRACK 5",
    title: "REAL ANALYSIS & MEASURE THEORY",
    description:
      "Dive into the rigorous foundations of calculus and analysis...",
    idealFor:
      "Pure mathematics enthusiasts, those planning research in analysis...",
    topics: [
      "Sequences and Series",
      "Metric Spaces and Topological Concepts",
      "Continuity and Differentiability",
      "Riemann and Lebesgue Integration",
      "Measure Theory Fundamentals",
      "Convergence Theorems",
      "Function Spaces",
    ],
    samplePapers: [
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-1.pdf",
      },
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-2.pdf",
      },
    ],
    resources: [
      "Lorem ipsum dolor sit amet...",
      "Ut enim ad minim veniam...",
      "Duis aute irure dolor in reprehenderit...",
    ],
    bgImage: "/tracks/track-1-bg.png",
  },
  {
    id: "track-6",
    season: "season2",
    trackNumber: "TRACK 6",
    title: "REAL ANALYSIS & MEASURE THEORY",
    description:
      "Dive into the rigorous foundations of calculus and analysis...",
    idealFor:
      "Pure mathematics enthusiasts, those planning research in analysis...",
    topics: [
      "Sequences and Series",
      "Metric Spaces and Topological Concepts",
      "Continuity and Differentiability",
      "Riemann and Lebesgue Integration",
      "Measure Theory Fundamentals",
      "Convergence Theorems",
      "Function Spaces",
    ],
    samplePapers: [
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-1.pdf",
      },
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-2.pdf",
      },
    ],
    resources: [
      "Lorem ipsum dolor sit amet...",
      "Ut enim ad minim veniam...",
      "Duis aute irure dolor in reprehenderit...",
    ],
    bgImage: "/tracks/track-1-bg.png",
  },
  {
    id: "track-7",
    season: "season2",
    trackNumber: "TRACK 7",
    title: "REAL ANALYSIS & MEASURE THEORY",
    description:
      "Dive into the rigorous foundations of calculus and analysis...",
    idealFor:
      "Pure mathematics enthusiasts, those planning research in analysis...",
    topics: [
      "Sequences and Series",
      "Metric Spaces and Topological Concepts",
      "Continuity and Differentiability",
      "Riemann and Lebesgue Integration",
      "Measure Theory Fundamentals",
      "Convergence Theorems",
      "Function Spaces",
    ],
    samplePapers: [
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-1.pdf",
      },
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-2.pdf",
      },
    ],
    resources: [
      "Lorem ipsum dolor sit amet...",
      "Ut enim ad minim veniam...",
      "Duis aute irure dolor in reprehenderit...",
    ],
    bgImage: "/tracks/track-1-bg.png",
  },
  {
    id: "track-8",
    season: "season2",
    trackNumber: "TRACK 8",
    title: "REAL ANALYSIS & MEASURE THEORY",
    description:
      "Dive into the rigorous foundations of calculus and analysis...",
    idealFor:
      "Pure mathematics enthusiasts, those planning research in analysis...",
    topics: [
      "Sequences and Series",
      "Metric Spaces and Topological Concepts",
      "Continuity and Differentiability",
      "Riemann and Lebesgue Integration",
      "Measure Theory Fundamentals",
      "Convergence Theorems",
      "Function Spaces",
    ],
    samplePapers: [
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-1.pdf",
      },
      {
        title: "Lorem Ipsum Dolor",
        file: "/pdfs/sample-paper-2.pdf",
      },
    ],
    resources: [
      "Lorem ipsum dolor sit amet...",
      "Ut enim ad minim veniam...",
      "Duis aute irure dolor in reprehenderit...",
    ],
    bgImage: "/tracks/track-1-bg.png",
  },
];
