// ---------------------------------------------------------------------------
// Site-wide configuration — psyite.dev
// ---------------------------------------------------------------------------

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  owner?: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  primaryContact: string;
  nav: NavItem[];
  socials: SocialLink[];
}

const siteConfig: SiteConfig = {
  name: "psyite.dev",
  tagline: "Engineering that ships — from prototype to production.",
  description:
    "psyite.dev is a freelance engineering studio founded by Shrey Alkhaniya and Hardik Parashar. We design, build, and scale full-stack web applications for startups and growth-stage companies using the modern MERN stack. Six-plus years of combined experience, zero fluff.",
  url: "https://psyite.dev",
  primaryContact: "shreyalkhaniya97@gmail.com",

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  socials: [
    // Email
    {
      platform: "email",
      url: "mailto:shreyalkhaniya97@gmail.com",
      owner: "Shrey Alkhaniya",
    },
    {
      platform: "email",
      url: "mailto:dev.hardik.parashar@gmail.com",
      owner: "Hardik Parashar",
    },

    // LinkedIn
    {
      platform: "linkedin",
      url: "https://www.linkedin.com/in/shrey-alkhaniya/",
      owner: "Shrey Alkhaniya",
    },
    {
      platform: "linkedin",
      url: "https://www.linkedin.com/in/hardik-parashar-007/",
      owner: "Hardik Parashar",
    },

    // GitHub
    {
      platform: "github",
      url: "https://github.com/shreyalkhaniya97",
      owner: "Shrey Alkhaniya",
    },
    {
      platform: "github",
      url: "https://github.com/hardikparashar",
      owner: "Hardik Parashar",
    },
  ],
};

export default siteConfig;
