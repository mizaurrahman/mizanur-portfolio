export const projects = [
  {
    slug: "supercards",
    name: "SuperCards",
    category: "SaaS · Multi-tenant",
    url: "https://app.supercards.ca",
    summary:
      "Multi-tenant SaaS platform. Each customer works in its own workspace, with a Quasar web app and mobile builds in Quasar and React Native, backed by a Laravel API.",
    highlights: [
      "Built tenant-aware product UI in Vue.js and Quasar, including shared component patterns.",
      "Shipped the mobile app with Quasar and React Native against the same Laravel API.",
      "Deployed production on AWS with Docker, Terraform, S3, and CloudFront.",
      "Covered critical user flows with Cypress before release.",
    ],
    stack: ["Quasar", "Vue.js", "React Native", "Laravel", "Docker", "AWS", "Terraform", "Cypress"],
  },
  {
    slug: "meetnsync",
    name: "Meet N Sync",
    category: "SaaS · Collaboration",
    url: "https://app.meetnsync.com",
    summary:
      "Collaboration workspace for planning, meetings, standups, workshops, bookings, release notes, and reports, with each activity tied to its project.",
    highlights: [
      "Built the Quasar and Vue.js interface for initiatives, meetings, standups, workshops, and bookings.",
      "Shipped iOS and Android builds with Quasar, backed by the Laravel API.",
    ],
    stack: ["Quasar", "Vue.js", "Laravel"],
  },
  {
    slug: "prettymart",
    name: "PrettyMart BD",
    category: "Marketplace",
    url: "https://prettymartbd.com/",
    summary:
      "Multi-vendor marketplace for Bangladesh, with admin and vendor dashboards and role-based access.",
    highlights: [],
    stack: ["React", "Next.js", "Redux", "Laravel", "MySQL"],
  },
  {
    slug: "jobsite",
    name: "Job Site",
    category: "Hiring Platform",
    url: "https://jobs.prettymartbd.com/",
    summary: "Hiring platform where the team posts roles and candidates search and apply.",
    highlights: [],
    stack: ["Vue.js", "Vuex", "Laravel", "MySQL"],
  },
];
