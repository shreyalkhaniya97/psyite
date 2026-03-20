// ---------------------------------------------------------------------------
// Services — psyite.dev
// ---------------------------------------------------------------------------

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  idealFor: string[];
}

const services: Service[] = [
  {
    slug: "mvp-development",
    title: "MVP Development",
    shortDescription:
      "Go from idea to a working product in weeks, not months. We build lean, investor-ready MVPs that validate your concept fast.",
    fullDescription:
      "Speed matters when you are testing a market hypothesis. We work closely with founders to distill the core value proposition into a focused feature set, then architect and ship a production-grade MVP on a tight timeline. Every decision — from database schema to deployment pipeline — is made with future scalability in mind so you never have to throw the codebase away when traction hits.",
    deliverables: [
      "Product scoping & feature prioritization workshop",
      "UI/UX wireframes and interactive prototype",
      "Full-stack application (React / Next.js + Node.js + MongoDB)",
      "Authentication, role-based access & core business logic",
      "Cloud deployment with CI/CD (Vercel, AWS, or Railway)",
      "Post-launch bug-fix window (2 weeks)",
    ],
    idealFor: [
      "Pre-seed and seed-stage startups",
      "Solo founders validating a new product idea",
      "Innovation teams inside larger organizations",
    ],
  },
  {
    slug: "full-stack-web-apps",
    title: "Full-Stack Web Apps",
    shortDescription:
      "End-to-end development of robust, feature-rich web applications built on the MERN stack and tailored to your business workflows.",
    fullDescription:
      "Whether you need an internal operations dashboard, a customer-facing SaaS platform, or a complex multi-tenant system, we handle everything from database design through API architecture to pixel-perfect front-end implementation. Our engineering process emphasizes clean code, automated testing, and thorough documentation so your team can maintain and extend the product with confidence long after handoff.",
    deliverables: [
      "Technical architecture document & data-model design",
      "Responsive front-end (React / Next.js with Tailwind CSS)",
      "RESTful or GraphQL API layer (Node.js / Express)",
      "Database design & migrations (MongoDB / PostgreSQL)",
      "Third-party integrations (payments, email, analytics, etc.)",
      "Automated test suite & CI/CD pipeline",
      "Developer documentation & knowledge-transfer session",
    ],
    idealFor: [
      "Growth-stage startups building their core platform",
      "Businesses replacing spreadsheets with custom tooling",
      "Teams that need senior-level execution without full-time hires",
    ],
  },
  {
    slug: "web-app-scaling",
    title: "Web App Scaling",
    shortDescription:
      "Your product found traction — now make sure the tech keeps up. We re-architect and optimize applications for 10x growth.",
    fullDescription:
      "Scaling is rarely just about adding more servers. We audit your existing stack, identify bottlenecks in queries, rendering pipelines, and infrastructure, then implement targeted improvements: caching layers, database indexing, horizontal scaling patterns, and queue-based processing. The result is an application that handles surging traffic gracefully while keeping cloud costs under control.",
    deliverables: [
      "Comprehensive performance & architecture audit",
      "Bottleneck identification with load-test benchmarks",
      "Database query optimization & indexing strategy",
      "Caching layer implementation (Redis / CDN)",
      "Horizontal scaling & auto-scaling configuration",
      "Background job processing (Bull / BullMQ queues)",
      "Monitoring & alerting setup (Datadog, Sentry, or equivalent)",
    ],
    idealFor: [
      "SaaS products experiencing rapid user growth",
      "E-commerce platforms preparing for seasonal traffic spikes",
      "Applications with degrading response times or rising infra costs",
    ],
  },
  {
    slug: "maintenance-and-modernization",
    title: "Maintenance & Modernization",
    shortDescription:
      "Bring legacy codebases into the modern era. We refactor, upgrade dependencies, and improve developer experience without disrupting users.",
    fullDescription:
      "Technical debt compounds silently until every new feature takes twice as long to ship. We specialize in incremental modernization: migrating class components to hooks, upgrading Node.js runtimes, replacing brittle jQuery layers with React, and introducing TypeScript — all while keeping the product live and stable. You get a codebase your team actually enjoys working in.",
    deliverables: [
      "Codebase health assessment & dependency audit",
      "Incremental migration plan with zero-downtime rollout",
      "Framework & library upgrades (React 18+, Node 20+, etc.)",
      "TypeScript adoption & type-safety improvements",
      "Test coverage expansion & linting standardization",
      "Improved CI/CD workflows & deployment automation",
    ],
    idealFor: [
      "Products running on outdated or unsupported frameworks",
      "Teams struggling with slow feature velocity due to tech debt",
      "Companies preparing a codebase for investor due diligence",
    ],
  },
  {
    slug: "performance-and-seo",
    title: "Performance & SEO Improvements",
    shortDescription:
      "Faster load times, higher search rankings, better conversions. We optimize your web app for Core Web Vitals and organic visibility.",
    fullDescription:
      "Page speed and search visibility are revenue levers. We run a thorough audit of your application against Google's Core Web Vitals, Lighthouse scores, and on-page SEO best practices, then implement a prioritized set of fixes: image optimization, code splitting, server-side rendering, structured data, meta-tag strategies, and more. Clients typically see measurable ranking improvements within 4-6 weeks.",
    deliverables: [
      "Core Web Vitals & Lighthouse performance audit",
      "Image optimization & lazy-loading implementation",
      "Code splitting, tree-shaking & bundle-size reduction",
      "Server-side rendering / static generation setup (Next.js)",
      "On-page SEO audit with meta-tag & structured-data fixes",
      "Performance monitoring dashboard & regression alerts",
    ],
    idealFor: [
      "Content-driven sites and blogs seeking organic traffic",
      "E-commerce stores where page speed directly impacts revenue",
      "SaaS marketing sites competing for high-intent keywords",
    ],
  },
  {
    slug: "dedicated-freelance-support",
    title: "Dedicated Freelance Support",
    shortDescription:
      "Embed a senior full-stack engineer directly into your team. Flexible hours, seamless collaboration, no recruitment overhead.",
    fullDescription:
      "Sometimes you do not need a project — you need a person. Our dedicated support model lets you bring in a senior MERN-stack engineer on a part-time or full-time basis to work alongside your existing team. We plug into your tools (Jira, Linear, Slack, GitHub) and your rituals (stand-ups, sprint planning) from day one, delivering the same velocity as a full-time hire with the flexibility of a freelance engagement.",
    deliverables: [
      "Dedicated senior engineer (20 or 40 hrs/week)",
      "Onboarding within your existing workflows & tools",
      "Sprint-aligned deliverables with async status updates",
      "Code reviews, pair programming & mentorship for junior devs",
      "Flexible engagement length (month-to-month)",
    ],
    idealFor: [
      "Startups that need senior talent but cannot justify a full-time salary",
      "Teams with temporary capacity gaps or parental-leave cover",
      "CTOs who want a trusted engineering partner on speed-dial",
    ],
  },
];

export default services;
