export type EventItem = {
  id: string;
  title: string;
  description: string;
  link: string;
  cursorLogo: string; // path to logo
};

export const OTHER_EVENTS: EventItem[] = [
  {
    id: "iiwcpc",
    title: "IIWCPC",
    description:
      "India International Women's Competitive Programming Championship, a coding competition for women in India",
    link: "https://www.iiwcpc.stemvibe.org/",
    cursorLogo: "/logos/iiwcpc-cursor.png",
  },
  {
    id: "inter-iit-math",
    title: "INTER IIT MATH BOWL",
    description:
      "A 2-day intense mathematical competition sponsored by STEMvibe, bringing together the brightest minds from IITs across India to compete in advanced problem-solving.",
    link: "https://www.interiit-tech.com/problem-statement",
    cursorLogo: "/logos/inter-iit-cursor.png",
  },
  {
    id: "aimo",
    title: "STEMVIBE AIMO TEAM",
    description:
      "India's frontier AI team competing in the $10 million AI Mathematical Olympiad, proving that Indian researchers can compete at the cutting edge of AI research.",
    link: "https://www.stemvibe.org/",
    cursorLogo: "/logos/aimo-cursor.png",
  },
];
