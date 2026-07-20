export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  updated: string;
  isoDate: string;
  readTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "commercial-refrigerator-not-cooling-orlando",
    category: "Commercial refrigeration",
    title: "Commercial Refrigerator Not Cooling? What Orlando Operators Should Check First",
    excerpt: "A practical guide to airflow, door seals, condenser conditions, temperature readings, and the point when professional diagnostics are the safer choice.",
    image: "/media/commercial-refrigeration.jpg",
    alt: "Stainless commercial refrigerators in a professional restaurant kitchen",
    updated: "Updated July 2026",
    isoDate: "2026-07-19",
    readTime: "5 min read",
  },
  {
    slug: "walk-in-cooler-temperature-problems-central-florida",
    category: "Walk-in coolers",
    title: "Walk-In Cooler Temperature Problems in Central Florida: Causes and Next Steps",
    excerpt: "Learn what rising temperatures, ice buildup, short cycling, and warm product can indicate—and what information helps a technician diagnose the problem faster.",
    image: "/media/walk-in-cooler.jpg",
    alt: "Shelving and refrigeration equipment inside a commercial walk-in cooler",
    updated: "Updated July 2026",
    isoDate: "2026-07-19",
    readTime: "6 min read",
  },
  {
    slug: "commercial-ice-machine-not-making-ice-orlando",
    category: "Ice machines",
    title: "Commercial Ice Machine Not Making Ice? Common Causes for Orlando Businesses",
    excerpt: "From water supply and dirty components to freeze-cycle and harvest problems, here is how to protect the machine and prepare for an on-site service visit.",
    image: "/media/ice-machine.jpg",
    alt: "Commercial ice machine bin filled with fresh ice",
    updated: "Updated July 2026",
    isoDate: "2026-07-19",
    readTime: "5 min read",
  },
];
