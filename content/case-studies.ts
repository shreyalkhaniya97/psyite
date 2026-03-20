// ---------------------------------------------------------------------------
// Case Studies — psyite.dev
// ---------------------------------------------------------------------------

export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  responsibilities: string[];
  technologies: string[];
  outcomes: string[];
  featured: boolean;
  confidential: boolean;
}

const caseStudies: CaseStudy[] = [
  {
    slug: "saas-analytics-dashboard",
    title: "Real-Time Analytics Dashboard for a B2B SaaS Platform",
    category: "SaaS",
    summary:
      "Designed and shipped a real-time analytics dashboard that replaced a clunky spreadsheet workflow, cutting the client's reporting time from hours to seconds.",
    problem:
      "A fast-growing B2B SaaS company was generating thousands of events per minute but had no way to surface actionable insights for customers. Account managers exported CSVs manually, pasted data into Google Sheets, and emailed reports — a process that consumed 15+ hours per week and frequently contained errors.",
    solution:
      "We built a multi-tenant analytics dashboard powered by server-sent events for live data streaming. MongoDB aggregation pipelines processed raw event data into pre-computed rollups, while a React front-end with Recharts rendered interactive charts and filterable tables. Role-based access ensured each customer only saw their own data, and a scheduled PDF-export feature eliminated manual reporting entirely.",
    responsibilities: [
      "Technical architecture & data-model design",
      "Real-time event ingestion pipeline (Node.js + BullMQ)",
      "MongoDB aggregation pipelines & materialized views",
      "React dashboard with Recharts visualizations",
      "Role-based access control & multi-tenant data isolation",
      "Automated PDF report generation & email delivery",
      "CI/CD pipeline & staging environment setup",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Recharts",
      "AWS (EC2, S3, SES)",
      "Docker",
    ],
    outcomes: [
      "Reduced weekly reporting effort from 15+ hours to zero",
      "Dashboard adopted by 92% of active customer accounts within 30 days",
      "Sub-200ms p95 latency on all dashboard queries",
      "Contributed to a 14% reduction in customer churn over two quarters",
    ],
    featured: true,
    confidential: true,
  },
  {
    slug: "ecommerce-platform-rebuild",
    title: "E-Commerce Platform Rebuild & Performance Overhaul",
    category: "E-Commerce",
    summary:
      "Migrated a legacy e-commerce monolith to a modern MERN stack, tripling page-load speed and increasing mobile conversion rates by 28%.",
    problem:
      "An established D2C brand was running on a heavily customized legacy platform that had become nearly impossible to maintain. Page load times exceeded 6 seconds on mobile, the checkout flow had a 74% abandonment rate, and every feature request required weeks of developer time due to tangled spaghetti code.",
    solution:
      "We executed a phased migration: first rebuilding the storefront as a Next.js application with server-side rendering and static generation for product pages, then replacing the backend with a Node.js/Express API backed by MongoDB. Stripe integration handled payments, and a Redis-backed cart service ensured sub-100ms add-to-cart operations. The new architecture supported A/B testing out of the box, enabling the marketing team to iterate on conversion experiments independently.",
    responsibilities: [
      "Legacy codebase audit & migration roadmap",
      "Next.js storefront with SSR/SSG product pages",
      "Node.js + Express REST API with MongoDB",
      "Stripe payment integration & webhook handling",
      "Redis-backed shopping cart & session management",
      "Image optimization pipeline (Sharp + Cloudflare CDN)",
      "Performance tuning to achieve 95+ Lighthouse scores",
    ],
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "Stripe",
      "Cloudflare",
      "Vercel",
      "Sharp",
      "Tailwind CSS",
    ],
    outcomes: [
      "Page load time reduced from 6.2s to 1.8s on mobile (3G)",
      "Mobile conversion rate increased by 28%",
      "Lighthouse performance score improved from 34 to 96",
      "Feature deployment cycle shortened from weeks to days",
    ],
    featured: true,
    confidential: true,
  },
  {
    slug: "healthcare-patient-portal",
    title: "HIPAA-Aligned Patient Portal for a Telehealth Startup",
    category: "Healthcare",
    summary:
      "Built a secure patient portal with appointment scheduling, video consultations, and encrypted health-record access — all aligned with HIPAA technical safeguards.",
    problem:
      "A seed-stage telehealth startup needed a patient-facing portal that could handle appointment booking, secure messaging, and video consultations while meeting HIPAA's technical safeguard requirements. They had limited runway and needed an MVP within eight weeks to close their next funding round.",
    solution:
      "We delivered a production-ready portal in seven weeks. The front-end was a React SPA with strict CSP headers, while the Node.js backend enforced field-level encryption on all protected health information stored in MongoDB. Twilio powered video consultations, and a custom scheduling engine handled provider availability, time-zone logic, and automated reminders. Audit logging captured every data-access event for compliance review.",
    responsibilities: [
      "HIPAA technical-safeguard requirements mapping",
      "React SPA with strict Content Security Policy",
      "Node.js API with field-level encryption (MongoDB CSFLE)",
      "Twilio Video integration for telehealth consultations",
      "Custom scheduling engine with time-zone support",
      "Audit logging & access-control middleware",
      "Deployment on HIPAA-eligible AWS infrastructure",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "MongoDB CSFLE",
      "Twilio Video",
      "AWS (ECS, DocumentDB, KMS)",
      "Socket.io",
      "Tailwind CSS",
    ],
    outcomes: [
      "MVP delivered in 7 weeks — one week ahead of schedule",
      "Passed third-party HIPAA security assessment on first review",
      "Supported 1,200+ patient consultations in the first 60 days",
      "Helped the startup close a $2.4M seed round",
    ],
    featured: true,
    confidential: true,
  },
  {
    slug: "fintech-expense-management",
    title: "Expense Management App for a Fintech Startup",
    category: "Fintech",
    summary:
      "Developed a real-time expense tracking and approval platform that integrated with major banking APIs, reducing manual reconciliation by 90%.",
    problem:
      "A fintech startup building corporate expense-management tools had a proof-of-concept that could not scale beyond a handful of beta users. The existing codebase lacked proper transaction handling, had no automated reconciliation, and the UI was too slow to use during month-end close when thousands of transactions needed review.",
    solution:
      "We re-architected the application around an event-driven model. Each expense submission triggered a pipeline: receipt OCR via a third-party API, automatic categorization, policy-rule evaluation, and manager notification. A React dashboard with virtualized lists handled tens of thousands of line items without jank. Bank-feed integrations (Plaid) matched incoming transactions to submitted expenses automatically, and an approval-workflow engine supported configurable multi-level sign-off chains.",
    responsibilities: [
      "Event-driven architecture design (Node.js + BullMQ)",
      "Plaid bank-feed integration & transaction matching",
      "Receipt OCR pipeline with automatic categorization",
      "React dashboard with virtualized data tables",
      "Configurable multi-level approval workflow engine",
      "MongoDB transaction handling & idempotency patterns",
      "End-to-end & integration test suites",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Plaid API",
      "AWS Lambda",
      "S3",
      "Tailwind CSS",
      "Vitest",
    ],
    outcomes: [
      "Manual reconciliation effort reduced by 90%",
      "Dashboard renders 50,000+ line items at 60fps",
      "Approval cycle time cut from 3 days to under 4 hours",
      "Platform scaled to 120 corporate accounts within first quarter",
    ],
    featured: false,
    confidential: true,
  },
  {
    slug: "logistics-tracking-platform",
    title: "Real-Time Fleet & Shipment Tracking Platform",
    category: "Logistics",
    summary:
      "Built a live shipment-tracking dashboard with GPS integration and automated ETAs, giving operations teams full visibility across a 500-vehicle fleet.",
    problem:
      "A mid-size logistics company managed a fleet of 500+ vehicles using phone calls and WhatsApp messages. Dispatchers had no centralized view of vehicle locations, delivery statuses were updated hours after the fact, and customers had no self-service tracking — resulting in a high volume of 'where is my shipment?' support calls.",
    solution:
      "We developed a real-time tracking platform that ingested GPS telemetry from on-vehicle IoT devices via MQTT, processed it through a Node.js event stream, and rendered live positions on a React map dashboard using Mapbox. Geofencing logic triggered automatic status updates (departed, in-transit, arriving, delivered), and a customer-facing tracking page eliminated the need for most support inquiries. MongoDB time-series collections stored historical route data for analytics and ETA model training.",
    responsibilities: [
      "MQTT telemetry ingestion service (Node.js)",
      "Real-time WebSocket layer for live map updates",
      "React dashboard with Mapbox GL integration",
      "Geofencing engine for automated status transitions",
      "Customer-facing shipment tracking page",
      "MongoDB time-series collections for route history",
      "ETA calculation service based on historical data",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "Socket.io",
      "MQTT",
      "Mapbox GL",
      "Docker",
      "AWS (ECS, IoT Core)",
    ],
    outcomes: [
      "100% real-time visibility across all 500+ vehicles",
      "Support call volume for shipment status inquiries dropped by 65%",
      "Automated ETA accuracy within a 12-minute window on average",
      "Operations team saved an estimated 40 person-hours per week",
    ],
    featured: false,
    confidential: true,
  },
];

export default caseStudies;
