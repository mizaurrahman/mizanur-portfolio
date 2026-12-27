import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  featured?: boolean;
  summary: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  projects: string[];
};

export const services: Service[] = [
  {
    slug: "web-ui",
    title: "Web UI Delivery",
    icon: "layout",
    featured: true,
    summary: "Production interfaces in React, Next.js, Vue.js, and Quasar, from screen design through delivery.",
    description:
      "I own production UI delivery in React, Vue.js, and Quasar, from screen design through REST API integration. The focus is on clear interfaces and shared component patterns that the next engineer can maintain.",
    deliverables: [
      "Responsive product screens and dashboards",
      "Shared, reusable component patterns",
      "Forms, filters, reports, and data-heavy workspaces",
      "Integration with backend REST APIs",
    ],
    technologies: ["React", "Next.js", "Redux", "Vue.js", "Quasar", "Vuex", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap 5"],
    projects: ["supercards", "pennyperfect", "servicedesk", "prettymart"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    icon: "phone",
    summary: "Cross-platform apps with Quasar and React Native that share the same patterns as the web product.",
    description:
      "I ship iOS and Android apps with Quasar, Capacitor, and React Native, backed by the same APIs as the web product so both platforms stay aligned.",
    deliverables: [
      "iOS and Android builds from a shared codebase",
      "Mobile screens aligned with the web product",
      "Integration with existing backend APIs",
    ],
    technologies: ["Quasar", "React Native", "Flutter", "Capacitor", "iOS", "Android"],
    projects: ["supercards", "meetnsync"],
  },
  {
    slug: "apis",
    title: "Laravel and Node.js APIs",
    icon: "server",
    summary: "REST API work with Laravel and Node.js, covering auth flows and release-ready integrations.",
    description:
      "I work with Laravel and Node.js REST APIs, from agreeing on API contracts with backend and QA to connecting auth flows and integrations that are ready for release.",
    deliverables: [
      "REST API contracts and integrations",
      "Authentication flows",
      "Database-backed product features",
    ],
    technologies: ["PHP", "Laravel", "Node.js", "Express.js", "NestJS", "JWT", "MySQL", "PostgreSQL", "MongoDB", "Redis"],
    projects: ["supercards", "pennyperfect", "servicedesk", "meetnsync"],
  },
  {
    slug: "ai-integration",
    title: "AI Integration and Automation",
    icon: "spark",
    summary: "AI model API integrations and automations connected to product and internal workflows.",
    description:
      "I integrate AI model APIs and build automations that connect those models to product and internal workflows, including OpenAI résumé import and an MCP integration that gives AI agents support-ticket context.",
    deliverables: [
      "AI model API integrations inside product features",
      "MCP integrations for AI agents",
      "Workflow automations and local LLM integration",
    ],
    technologies: ["OpenAI API", "MCP", "AI Model API Integrations", "Automations", "Local LLM Integration", "OpenClaw", "Cursor"],
    projects: ["supercards", "pennyperfect", "servicedesk", "meetnsync"],
  },
  {
    slug: "aws-devops",
    title: "AWS and DevOps",
    icon: "cloud",
    summary: "Production deployments on AWS with Docker, Terraform, Nginx, S3, and CloudFront.",
    description:
      "I deploy and operate production workloads on AWS, running containerized APIs on EC2 and serving frontends from S3 and CloudFront, with infrastructure managed in Terraform.",
    deliverables: [
      "Docker-based API deployments on EC2",
      "Frontend hosting on S3 and CloudFront",
      "Infrastructure as code with Terraform",
    ],
    technologies: ["AWS EC2", "S3", "CloudFront", "Route53", "Docker", "Kubernetes", "Terraform", "Nginx", "CI/CD"],
    projects: ["supercards"],
  },
  {
    slug: "testing",
    title: "Testing with Cypress",
    icon: "check",
    summary: "Cypress coverage for critical user flows before a release goes to production.",
    description:
      "I cover critical user flows with Cypress and use test-driven development to keep releases reliable, working alongside QA on release readiness.",
    deliverables: [
      "End-to-end coverage of critical user flows",
      "Test-driven development",
      "Release readiness checks with QA",
    ],
    technologies: ["Cypress", "Test-Driven Development (TDD)", "Git", "Scrum"],
    projects: ["supercards"],
  },
];
