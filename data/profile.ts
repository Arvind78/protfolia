export interface SnapshotMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  accent?: "lime" | "orange" | "neutral";
}

export interface TimelinePoint {
  period: string;
  title: string;
  context: string;
}

export const profile = {
  name: "Arvind Varma",
  role: "Full-Stack Engineer / GenAI Engineer",
  availability: "OPEN TO OPPORTUNITIES",
  heroHeadline: [
    "I BUILD DIGITAL PRODUCTS",
    "THAT THINK, SCALE",
    "AND MAKE AN IMPACT.",
  ],
  heroIntro:
    "Full-Stack Engineer with 2+ years of production experience building web, cross-platform mobile, and AI-enabled products with React, Next.js, TypeScript, Node.js, and Go — from architecture to production.",
  aboutHeadline: "ENGINEERING IS MORE THAN WRITING CODE.",
  aboutParagraphs: [
    "I approach software as an end-to-end discipline: shaping modular frontend architecture, hardened backend services, and automated production infrastructure rather than isolated feature tickets.",
    "Across full-stack product engineering, I build responsive web and mobile interfaces in React, Next.js (App Router), RemixJS, and React Native (Expo), backed by REST and GraphQL services in Node.js, Express.js, Go, and Python/FastAPI.",
    "On the backend and security layer, I implement Prisma and Redis caching, Clerk Auth and JWT sessions with granular RBAC, API hardening (Helmet, CORS, CSRF, rate limiting, HPP), and Razorpay payment workflows with HMAC signature verification and idempotent transaction locks.",
    "In Generative AI, I design citation-backed RAG pipelines using LangChain, LangGraph, OpenAI embeddings, and Pinecone vector search—combining recursive chunking with confidence-threshold fallbacks over async FastAPI endpoints—while deploying on Linux, Nginx, Caddy, Docker, GitHub Actions CI/CD, and AWS.",
  ],
  contactHeadline: ["HAVE AN IDEA?", "LET'S ENGINEER IT."],
  contact: {
    email: "av894883@gmail.com",
    phone: "+91 8948837171",
    location: "Chitrakoot, Uttar Pradesh, India",
    github: "https://github.com/arvind78",
    linkedin: "https://www.linkedin.com/in/arvind-varma-884a7423a/",
    resumePath: "/resume",
    resumePdfPath: "/resume/Arvind_Varma_Resume.pdf",
    resumeFileName: "Arvind_Varma_Resume.pdf",
  },
  aboutTimeline: [
    {
      period: "2018 – 2021",
      title: "PGDCA & B.A. — EMAX India & Bundelkhand University",
      context:
        "Post Graduate Diploma in Computer Applications alongside Bachelor of Arts in Uttar Pradesh, India.",
    },
    {
      period: "2021 – 2022",
      title: "Computer Instructor — Rukhmin Dreams Computer Education Institute",
      context:
        "Taught core computing fundamentals, logic, and practical software skills.",
    },
    {
      period: "2022 – 2023",
      title: "Full-Stack Web Development Training — Newton School & Internshala",
      context:
        "Remote engineering training in full-stack JavaScript, data structures, and web architecture.",
    },
    {
      period: "Jun 2024 – Jan 2025",
      title: "Frontend Developer — Cadillacs (Remote)",
      context:
        "Built modular React, Next.js, and RemixJS UI components with TypeScript, Tailwind CSS, and Redux Toolkit.",
    },
    {
      period: "Jan 2025 – Present",
      title: "Full-Stack Engineer — Cadillacs (Remote)",
      context:
        "Promoted within 7 months to own Node.js/Go APIs, security middleware, Razorpay webhooks, Linux/Nginx/Caddy ops, and CI/CD.",
    },
  ] satisfies TimelinePoint[],
  snapshotMetrics: [
    {
      id: "experience",
      value: "2+",
      label: "Years Production Experience",
      detail:
        "Building web, cross-platform mobile, and AI-enabled products with React, Next.js, TypeScript, Node.js, and Go.",
      accent: "lime",
    },
    {
      id: "promotion",
      value: "7MO",
      label: "Promoted to Full-Stack",
      detail:
        "Promoted from Frontend Developer to Full-Stack Engineer within 7 months at Cadillacs after owning APIs, security, and releases.",
      accent: "neutral",
    },
    {
      id: "packages",
      value: "02",
      label: "Published NPM Packages",
      detail:
        "Authored fillblocks-client (MongoDB-to-Arweave delta sync SDK) and random-char-gen (zero-dependency token utility).",
      accent: "neutral",
    },
    {
      id: "roles",
      value: "04",
      label: "Personas in PhilBlocks",
      detail:
        "Clerk Auth, JWT sync webhooks, and granular RBAC serving School, Teachers, Students, and Parents on Web & iOS/Android.",
      accent: "neutral",
    },
    {
      id: "lighthouse",
      value: "5→97",
      label: "PhilBlocks Lighthouse Score",
      detail:
        "Lifted Lighthouse Performance from 5 to 97 with a 90 Accessibility score via route-level code splitting, lazy loading, and image optimization.",
      accent: "orange",
    },
  ] satisfies SnapshotMetric[],
  techTicker: [
    "NEXT.JS",
    "REACT",
    "TYPESCRIPT",
    "REACT NATIVE",
    "NODE.JS",
    "GO",
    "PYTHON",
    "FASTAPI",
    "GRAPHQL",
    "PRISMA",
    "POSTGRESQL",
    "MONGODB",
    "REDIS",
    "LANGCHAIN",
    "LANGGRAPH",
    "PINECONE",
    "OPENAI API",
    "DOCKER",
    "AWS EC2 & S3",
    "NGINX",
    "CADDY",
    "THIRDWEB",
    "ARWEAVE",
  ],
};
