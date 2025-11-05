export const JOURNAL = [
  {
    id: "5-reasons-to-hire-devshilpee",
    title: `5 reasons to Hire “Devshilpee”.`,
    excerpt:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s...",
    content: [
      "This is where your full article body goes. Start with a strong opening and flow into supporting sections.",
      "Add more paragraphs, lists, images or quotes as needed. You can keep this array as long as you wish.",
      "Close with a clear takeaway or CTA.",
    ],
    date: "2024-07-22",
    readTime: 4,
    author: { name: "Kunal Gupta", avatar: "/assets/journal/icon.png" },
    cover: "/assets/journal/hero.png",
  },
  {
    id: "saas-just-launched-1",
    title: "Our SaaS Product Just Launched!",
    excerpt:
      "Remote work has drastically improved my design skills by giving me the freedom to experiment, focus, and learn at my own pace.",
    content: [
      "Launch details, roadmap, and early customer stories.",
      "Deep-dives on design decisions and technical stack.",
      "What’s next and how to get involved.",
    ],
    date: "2024-07-22",
    readTime: 4,
    author: { name: "Team Devshilpee", avatar: "/assets/journal/icon.png" },
    cover: "/assets/journal/img.png",
  },
  {
    id: "saas-just-launched-2",
    title: "Our SaaS Product Just Launched!",
    excerpt:
      "Remote work has drastically improved my design skills by giving me the freedom to experiment, focus, and learn at my own pace.",
    content: [
      "Launch details, roadmap, and early customer stories.",
      "Deep-dives on design decisions and technical stack.",
      "What’s next and how to get involved.",
    ],
    date: "2024-07-22",
    readTime: 4,
    author: { name: "Team Devshilpee", avatar: "/assets/journal/icon.png" },
    cover: "/assets/journal/img1.png",
  },
  {
    id: "saas-just-launched-3",
    title: "Our SaaS Product Just Launched!",
    excerpt:
      "Remote work has drastically improved my design skills by giving me the freedom to experiment, focus, and learn at my own pace.",
    content: [
      "Launch details, roadmap, and early customer stories.",
      "Deep-dives on design decisions and technical stack.",
      "What’s next and how to get involved.",
    ],
    date: "2024-07-22",
    readTime: 4,
    author: { name: "Team Devshilpee", avatar: "/assets/journal/icon.png" },
    cover: "/assets/journal/img2.png",
  },
  {
    id: "saas-just-launched-4",
    title: "Our SaaS Product Just Launched!",
    excerpt:
      "Remote work has drastically improved my design skills by giving me the freedom to experiment, focus, and learn at my own pace.",
    content: [
      "Launch details, roadmap, and early customer stories.",
      "Deep-dives on design decisions and technical stack.",
      "What’s next and how to get involved.",
    ],
    date: "2024-07-22",
    readTime: 4,
    author: { name: "Team Devshilpee", avatar: "/assets/journal/icon.png" },
    cover: "/assets/journal/img3.png",
  },
  {
    id: "saas-just-launched-5",
    title: "Our SaaS Product Just Launched!",
    excerpt:
      "Remote work has drastically improved my design skills by giving me the freedom to experiment, focus, and learn at my own pace.",
    content: [
      "Launch details, roadmap, and early customer stories.",
      "Deep-dives on design decisions and technical stack.",
      "What’s next and how to get involved.",
    ],
    date: "2024-07-22",
    readTime: 4,
    author: { name: "Team Devshilpee", avatar: "/assets/journal/icon.png" },
    cover: "/assets/journal/img4.png",
  },
    {
    id: "saas-just-launched-5",
    title: "Our SaaS Product Just Launched!",
    excerpt:
      "Remote work has drastically improved my design skills by giving me the freedom to experiment, focus, and learn at my own pace.",
    content: [
      "Launch details, roadmap, and early customer stories.",
      "Deep-dives on design decisions and technical stack.",
      "What’s next and how to get involved.",
    ],
    date: "2024-07-22",
    readTime: 4,
    author: { name: "Team Devshilpee", avatar: "/assets/journal/icon.png" },
    cover: "/assets/journal/img5.png",
  },
];

/* ----------------------------- utilities ----------------------------- */
export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
