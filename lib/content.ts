export const site = {
  name: "Nick Lal",
  role: "Software Developer",
  tagline: "I build things for the web.",
  about:
    "I work with Product, Design, and QA to turn real needs into clean, maintainable code. I like TypeScript, React, and Node, and I own things from start to finish.",
  links: [
    { label: "GitHub", href: "https://github.com/nickl-dev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nicklal/" }
  ],
  resume: "/nick-lal-resume.pdf"
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    title: "Weight tracker",
    description:
      "Log your weight in seconds and see the real trend, not the daily noise.",
    tags: ["TypeScript", "React", "Node", "Postgres (Supabase)"],
    href: "https://github.com/nickl-dev/weight-tracker"
  },
  {
    title: "auth",
    description: "Simple auth app. Register, log in, log out.",
    tags: ["TypeScript", "React", "Node", "Postgres (Supabase)"],
    href: "https://github.com/nickl-dev/auth"
  },
  {
    title: "URL Shortener",
    description: "Shrinks long URLs into short, shareable links.",
    tags: ["TypeScript", "React", "Node"],
    href: "https://github.com/nickl-dev/url-shortener-simple"
  }
];
