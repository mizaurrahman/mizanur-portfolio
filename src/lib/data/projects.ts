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
      "Integrated the OpenAI API for AI résumé import, which reads an uploaded résumé and fills structured profile sections such as experience, education, and skills.",
      "Built tenant-aware product UI in Vue.js and Quasar, including shared component patterns.",
      "Shipped the mobile app with Quasar and React Native against the same Laravel API.",
      "Deployed production on AWS: Laravel API on EC2 with Docker (MySQL, MongoDB, RabbitMQ, Nginx), frontend on S3 + CloudFront, infra with Terraform and Route53.",
      "Covered critical user flows with Cypress before release.",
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
      "Built AI-driven bookkeeping and other accounting work.",
      "Built Quasar and Vue.js screens for the chart of accounts, income and expense transactions, journal entries, and transaction import and export.",
      "Built financial reports for the income statement, balance sheet, general ledger, and monthly and daily summaries, backed by the Laravel accounting API.",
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
      "Integrated AI agents with support tickets through an MCP server, so Cursor can read redacted ticket context and screenshots, prepare a fix, and move the ticket to In Review after approval.",
      "Built the Quasar and Vue.js ticket workspace for ticket lists, filters, details, comments, attachments, and assignees.",
      "Brought client requests in through connected email inboxes and public web forms, with replies, acknowledgements, and email templates kept on the ticket.",
    ],
    stack: ["Quasar", "Vue.js", "Laravel", "MongoDB", "IMAP", "MCP"],
  },
  {
    slug: "meetnsync",
    filters: ["SaaS", "Mobile", "AI"],
    name: "Meet N Sync",
    category: "SaaS · Collaboration",
    url: "https://app.meetnsync.com",
    summary:
      "Online booking and meeting workspace for planning, meetings, standups, workshops, and bookings. Clients book from a shared link, meet on Google Meet or Zoom, and keep tasks, files, and comments with the appointment.",
    highlights: [
      "Built AI-driven meeting scheduling that aligns availability, bookings, and follow-up in one workspace.",
      "Built the Quasar and Vue.js interface for meetings, standups, workshops, public booking pages, availability, and paid bookings through bKash, Nagad, Rocket, Upay, or bank transfer.",
      "Connected Google Meet, Google Calendar, and Zoom for appointment video links, and shipped iOS and Android builds backed by the Laravel API.",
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
      "Built marketplace features with React, Next.js, and Redux, including PrettyMart BD during the Pretty Group role.",
      "Delivered responsive marketplace interfaces and connected them to Laravel and MySQL.",
      "Supported admin and vendor dashboards with role-based access.",
    ],
    stack: ["React", "Next.js", "Redux", "Laravel", "MySQL"],
  },
];
