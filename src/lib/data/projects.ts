export const projectFilters = ["All", "SaaS", "Mobile", "AI", "Marketplace"];

export const projects = [
  {
    slug: "supercards",
    filters: ["SaaS", "Mobile", "AI"],
    name: "SuperCards",
    category: "SaaS · Multi-tenant",
    url: "https://app.supercards.ca",
    summary:
      "Multi-tenant SaaS platform. Each customer works in its own workspace, with a Quasar web app and mobile builds in Quasar and React Native, backed by a Laravel API.",
    highlights: [
      "Built AI résumé import with the OpenAI API that fills profile sections from an uploaded résumé.",
      "Delivered tenant-aware web and mobile apps on a shared Laravel API.",
      "Ran production on AWS with Docker and Terraform, with Cypress covering critical flows.",
    ],
    stack: ["Quasar", "Vue.js", "React Native", "Laravel", "Docker", "AWS", "Terraform", "Cypress", "OpenAI API"],
  },
  {
    slug: "pennyperfect",
    filters: ["SaaS", "AI"],
    name: "PennyPerfect",
    category: "SaaS · Bookkeeping",
    url: "https://app.pennyperfect.ca/",
    summary:
      "Paperless bookkeeping application for digitizing business documents, tracking income and expenses, and viewing bookkeeping and accounting reports from a secure dashboard.",
    highlights: [
      "Built AI-driven bookkeeping for transactions, journal entries, and the chart of accounts.",
      "Delivered income statement, balance sheet, and general ledger reports on the Laravel API.",
    ],
    stack: ["Quasar", "Vue.js", "Laravel", "MySQL"],
  },
  {
    slug: "servicedesk",
    filters: ["SaaS", "AI"],
    name: "Service Desk",
    category: "SaaS · Support",
    url: "https://app.myservicedesk.ca",
    summary:
      "Support-ticket platform that connects clients and the team, with ticket streams, email sync, public request forms, email templates, and canned responses.",
    highlights: [
      "Connected AI agents to tickets through MCP so they can read redacted context and prepare fixes.",
      "Built the ticket workspace with request intake from email inboxes and public web forms.",
    ],
    stack: ["Quasar", "Vue.js", "Laravel", "MongoDB", "IMAP", "MCP"],
  },
  {
    slug: "meetnsync",
    filters: ["SaaS", "Mobile", "AI"],
    name: "Meet N Sync",
    category: "SaaS · Collaboration",
    url: "https://app.meetnsync.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.teamslice.meetnsync",
    summary:
      "Online booking and meeting workspace for planning, meetings, standups, workshops, and bookings. Clients book from a shared link, meet on Google Meet or Zoom, and keep tasks, files, and comments with the appointment.",
    highlights: [
      "Built AI-driven scheduling and public booking pages with local payment options.",
      "Integrated Google Meet, Google Calendar, and Zoom, and shipped the iOS and Android apps.",
    ],
    stack: ["Quasar", "Vue.js", "Laravel", "Capacitor", "Google Meet", "Zoom"],
  },
  {
    slug: "prettymart",
    filters: ["Marketplace"],
    name: "PrettyMart BD",
    category: "Marketplace",
    url: "https://prettymartbd.com/",
    summary:
      "Multi-vendor marketplace for Bangladesh, with admin and vendor dashboards and role-based access.",
    highlights: [
      "Built responsive marketplace screens connected to Laravel and MySQL.",
      "Supported admin and vendor dashboards with role-based access.",
    ],
    stack: ["React", "Next.js", "Redux", "Laravel", "MySQL"],
  },
];
