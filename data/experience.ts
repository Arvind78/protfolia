export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  division?: string;
  location: string;
  role: string;
  period: string;
  durationNote: string;
  promoted?: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "cadillacs-fullstack",
    index: "01",
    company: "Cadillacs",
    division: "Software & Blockchain Solutions",
    location: "Remote",
    role: "Full-Stack Engineer",
    period: "January 2025 – Present",
    durationNote: "Current Role",
    promoted: true,
    summary:
      "Promoted from Frontend Developer to Full-Stack Engineer within 7 months after taking full ownership of backend APIs, security middleware, payment pipelines, and production releases.",
    highlights: [
      "Promoted from Frontend Developer to Full-Stack Engineer within 7 months after taking full ownership of backend APIs, security middleware, and production releases.",
      "Built scalable REST and GraphQL services in Node.js, Express.js, and Go using Prisma and Redis caching, hardened with Helmet, CORS, CSRF protection, rate limiting, HPP, and structured loggers.",
      "Implemented Clerk Auth & JWT sessions with user sync webhooks and granular Role-Based Access Control (RBAC) across 4 distinct user roles.",
      "Engineered Razorpay payment & webhook workflows featuring HMAC signature verification, idempotent transaction locks, and automated fee receipts.",
      "Configured Linux servers behind Nginx and Caddy reverse proxies with automated SSL, and automated deployments via GitHub Actions CI/CD and AWS S3.",
      "Instrumented Sentry for runtime/API error tracking and PostHog for product funnel analytics; tuned PostgreSQL and MongoDB indexes for faster query performance.",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "Go",
      "GraphQL",
      "REST APIs",
      "Prisma",
      "Redis",
      "PostgreSQL",
      "MongoDB",
      "Clerk",
      "JWT",
      "RBAC",
      "Helmet / CSRF / CORS",
      "Razorpay",
      "Linux",
      "Nginx",
      "Caddy",
      "GitHub Actions",
      "AWS S3",
      "Sentry",
      "PostHog",
    ],
  },
  {
    id: "cadillacs-frontend",
    index: "02",
    company: "Cadillacs",
    division: "Software & Blockchain Solutions",
    location: "Remote",
    role: "Frontend Developer",
    period: "June 2024 – January 2025",
    durationNote: "7 Months",
    summary:
      "Built modular, responsive UI components across multi-framework web platforms and managed async client state cleanly.",
    highlights: [
      "Built modular, responsive UI components with React, Next.js, RemixJS, TypeScript, and Tailwind CSS.",
      "Managed asynchronous client state and data synchronization via Redux Toolkit.",
      "Collaborated across product and backend teams to ship accessible, responsive interfaces.",
    ],
    technologies: [
      "React",
      "Next.js",
      "RemixJS",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
    ],
  },
];
