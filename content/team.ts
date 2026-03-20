// ---------------------------------------------------------------------------
// Team — psyite.dev
// ---------------------------------------------------------------------------

export interface SocialLink {
  platform: "linkedin" | "github" | "email";
  url: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  yearsOfExperience: number;
  specialties: string[];
  techStack: string[];
  socials: SocialLink[];
}

const team: TeamMember[] = [
  {
    slug: "shrey-alkhaniya",
    name: "Shrey Alkhaniya",
    role: "Co-Founder & Full-Stack Engineer",
    bio: "Shrey is a product-minded engineer who thrives at the intersection of clean architecture and fast execution. Over 6+ years he has designed and shipped full-stack applications for startups across SaaS, fintech, and e-commerce — from zero-to-one MVPs to systems serving hundreds of thousands of users. He leads front-end architecture at psyite.dev, with deep expertise in React, Next.js, and server-side rendering strategies that deliver both performance and SEO results.",
    yearsOfExperience: 6,
    specialties: [
      "Front-end architecture & design systems",
      "React & Next.js (SSR, SSG, ISR)",
      "Node.js API design & microservices",
      "MongoDB data modeling & aggregation pipelines",
      "Performance optimization & Core Web Vitals",
      "CI/CD pipelines & cloud infrastructure (AWS, Vercel)",
    ],
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "Tailwind CSS",
      "Docker",
      "AWS",
      "Vercel",
      "Git",
    ],
    socials: [
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/shrey-alkhaniya/",
      },
      {
        platform: "github",
        url: "https://github.com/shreyalkhaniya97",
      },
      {
        platform: "email",
        url: "mailto:shreyalkhaniya97@gmail.com",
      },
    ],
  },
  {
    slug: "hardik-parashar",
    name: "Hardik Parashar",
    role: "Co-Founder & Full-Stack Engineer",
    bio: "Hardik is a systems-oriented engineer who brings rigor and reliability to every project he touches. With 6+ years building production applications across healthcare, logistics, and enterprise SaaS, he specializes in backend architecture, database performance, and real-time systems. At psyite.dev he owns backend design and infrastructure, ensuring every API is fast, every query is optimized, and every deployment is rock-solid.",
    yearsOfExperience: 6,
    specialties: [
      "Backend architecture & API design",
      "Node.js & Express microservices",
      "MongoDB performance tuning & indexing",
      "Real-time systems (WebSockets, SSE, MQTT)",
      "Queue-based processing (BullMQ, Redis)",
      "DevOps, containerization & monitoring",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
      "AWS",
      "Socket.io",
      "Git",
    ],
    socials: [
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/hardik-parashar-007/",
      },
      {
        platform: "github",
        url: "https://github.com/hardikparashar",
      },
      {
        platform: "email",
        url: "mailto:dev.hardik.parashar@gmail.com",
      },
    ],
  },
];

export default team;
