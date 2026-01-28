export type Track = {
  id: string;
  season: "season1" | "season2";
  trackNumber: string;
  title: string;
  description: string;
  topics: string[];
  resources: string[];
  idealFor: string;
  bgImage: string;
  samplePapers: { file: string; title: string; description: string }[];
};

export const TRACKS: Track[] = [
  {
    id: "track-1",
    season: "season1",
    trackNumber: "TRACK 1",
    title: "INTEGRATION & ANALYSIS",
    description:
      "Master the calculus toolkit for analyzing continuous functions, computing integrals, and evaluating infinite series. Explore limits, continuity, differentiability, and advanced problem-solving using differential equations and transform methods.",
    topics: [
      "Integrals and Substitution Techniques",
      "Infinite Series and Summation",
      "Limits and Continuity",
      "Differentiability and Mean Value Theorems",
      "Differential Equations and Recursion Relations",
      "Inequalities and Bounds",
      "Laplace and Fourier Transforms",
    ],
    resources: [
      "Stewart, J. (2015). Calculus (8th ed.). Boston, MA: Cengage Learning.",
      "Mendelson, E. (2022). Schaum’s Outline of Calculus (7th ed.). New York, NY: McGraw-Hill.",
      "Rudin, W. (1976). Principles of Mathematical Analysis (3rd ed.). New York, NY: McGraw-Hill.",
    ],
    idealFor: "Students who love calculus and analysis.",
    bgImage: "/track-1-bg.png",
    samplePapers: [
      {
        file: "/sample-paper/samples_i&a.pdf",
        title: "Integration & Analysis Samples",
        description: "Practice problems covering calculus, limits, and series.",
      },
    ],
  },
  {
    id: "track-2",
    season: "season1",
    trackNumber: "TRACK 2",
    title: "LINEAR ALGEBRA & OPTIMIZATION",
    description:
      "Explore vector spaces, linear transformations, and eigenvalues while solving complex optimization problems using linear programming and convex optimization techniques in high-dimensional spaces.",
    topics: [
      "Matrices, Determinants, and Linear Systems",
      "Eigenvalues and Eigenvectors",
      "Vector Spaces and Linear Transformations",
      "Diagonalization and Matrix Decomposition",
      "Convex Optimization and Duality",
      "Linear Programming and Simplex Method",
    ],
    resources: [
      "Strang, G. (2016). Introduction to Linear Algebra (5th ed.). Wellesley, MA: Wellesley-Cambridge Press.",
      "Boyd, S., & Vandenberghe, L. (2004). Convex Optimization. Cambridge, UK: Cambridge University Press.",
      "Axler, S. (2015). Linear Algebra Done Right (3rd ed.). Cham, Switzerland: Springer International Publishing.",
    ],
    idealFor: "Students fascinated by matrices and optimization.",
    bgImage: "/track-2-bg.png",
    samplePapers: [
      {
        file: "/sample-paper/samples_la.pdf",
        title: "Linear Algebra Samples",
        description: "Problems on vector spaces, matrices, and optimization.",
      },
    ],
  },
  {
    id: "track-3",
    season: "season1",
    trackNumber: "TRACK 3",
    title: "PROBABILITY & STATISTICS",
    description:
      "Understand probability distributions, random variables, and their transformations. Apply statistical inference methods ranging from hypothesis testing to Bayesian inference and stochastic process modeling.",
    topics: [
      "Random Variables and Distribution Functions",
      "Joint Distributions and Independence",
      "Limit Theorems and Convergence",
      "Statistical Inference and Hypothesis Testing",
      "Markov Chains and Stochastic Processes",
      "Bayesian Statistics and Inference",
      "Queuing Theory and Applications",
    ],
    resources: [
      "Blitzstein, J. K., & Hwang, J. (2019). Introduction to Probability (2nd ed.). Boca Raton, FL: CRC Press.",
      "Casella, G., & Berger, R. L. (2017). Statistical Inference (2nd ed.). Boston, MA: Cengage Learning.",
      "Grimmett, G., & Stirzaker, D. (2020). Probability and Random Processes (4th ed.). Oxford, UK: Oxford University Press.",
    ],
    idealFor: "Students interested in data science and stochastics.",
    bgImage: "/track-3-bg.png",
    samplePapers: [
      {
        file: "/sample-paper/samples_pns.pdf",
        title: "Probability & Statistics Samples",
        description: "Exercises on distributions, inference, and stochastic processes.",
      },
    ],
  },
  {
    id: "track-4",
    season: "season1",
    trackNumber: "TRACK 4",
    title: "GAME THEORY",
    description:
      "Analyze strategic interactions between rational players. Determine optimal strategies and equilibrium solutions in both competitive and cooperative game scenarios.",
    topics: [
      "Strategic Form and Extensive Form Games",
      "Nash Equilibria and Solution Concepts",
      "Rationalizable Strategies and Dominance",
      "Zero-sum and Non-zero-sum Games",
      "Impartial Games and Combinatorial Game Theory",
      "Backward and Forward Induction",
      "Mixed Strategies and Randomization",
    ],
    resources: [
      "Karlin, A. R., & Peres, Y. (2017). Game Theory, Alive. Providence, RI: American Mathematical Society.",
      "Berlekamp, E. R., Conway, J. H., & Guy, R. K. (2018). Winning Ways for Your Mathematical Plays, Volume 2 (2nd ed.). Boca Raton, FL: CRC Press.",
      "Osborne, M. J., & Rubinstein, A. (1994). A Course in Game Theory. Cambridge, MA: MIT Press.",
    ],
    idealFor: "Students who enjoy strategic thinking and logic.",
    bgImage: "/track-4-bg.png",
    samplePapers: [
      {
        file: "/sample-paper/samples_games.pdf",
        title: "Game Theory Samples",
        description: "Strategic problems involving Nash equilibria and game forms.",
      },
    ],
  },
];
