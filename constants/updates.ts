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
    date: "30.11.2025, MON",
    title: "ANIM VOLUPTATE IRURE IN DO AUTE EST CONSEQUAT LABORUM EST LABORUM",
    description:
      "Anim voluptate irure in do aute est consequat laborum est laborum sit officia commodo cupidatat. Labore et magna est deserunt cillum non commodo anim ad est officia consequat mollit.",
    image: "/video-thumb-placeholder.png", // can be empty div if not available
    link: "/videos/1",
  },

  {
    id: 2,
    type: "blog",
    date: "30.11.2025, MON",
    title: "ANIM VOLUPTATE IRURE IN DO AUTE EST CONSEQUAT LABORUM EST LABORUM",
    description:
      "Anim voluptate irure in do aute est consequat laborum est laborum sit officia commodo cupidatat. Labore et magna est deserunt cillum non commodo anim ad est officia consequat mollit.",
    link: "/blogs/1",
  },
  {
    id: 3,
    type: "blog",
    date: "30.11.2025, MON",
    title: "ANIM VOLUPTATE IRURE IN DO AUTE EST CONSEQUAT LABORUM EST LABORUM",
    description:
      "Anim voluptate irure in do aute est consequat laborum est laborum sit officia commodo cupidatat. Labore et magna est deserunt cillum non commodo anim ad est officia consequat mollit.",
    link: "/blogs/2",
  },
  {
    id: 4,
    type: "blog",
    date: "30.11.2025, MON",
    title: "ANIM VOLUPTATE IRURE IN DO AUTE EST CONSEQUAT LABORUM EST LABORUM",
    description:
      "Anim voluptate irure in do aute est consequat laborum est laborum sit officia commodo cupidatat. Labore et magna est deserunt cillum non commodo anim ad est est officia consequat mollit.",
    link: "/blogs/3",
  },
  {
    id: 5,
    type: "blog",
    date: "30.11.2025, MON",
    title: "ANIM VOLUPTATE IRURE IN DO AUTE EST CONSEQUAT LABORUM EST LABORUM",
    description:
      "Anim voluptate irure in do aute est consequat laborum est laborum sit officia commodo cupidatat. Labore et magna est deserunt cillum non commodo anim ad est officia consequat mollit.",
    link: "/blogs/4",
  },
];
