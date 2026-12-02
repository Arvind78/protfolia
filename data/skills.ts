export interface SkillItem {
  name: string;
  context?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  iconName:
    | "layout"
    | "server"
    | "database"
    | "sparkles"
    | "cloud"
    | "blocks"
    | "wrench";
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend & Mobile",
    subtitle: "Web, App Router & Cross-Platform UI",
    iconName: "layout",
    items: [
      { name: "React", context: "Modular UI Architecture" },
      { name: "Next.js (App Router)", context: "SSR, Metadata & Performance" },
      { name: "TypeScript", context: "Strict Type Systems" },
      { name: "JavaScript (ES6+)", context: "Async & Browser APIs" },
      { name: "RemixJS", context: "Nested Routes & Loaders" },
      { name: "React Native", context: "iOS & Android Apps" },
      { name: "Expo", context: "Mobile Build & Delivery" },
      { name: "Redux Toolkit", context: "Async Client State" },
      { name: "Tailwind CSS", context: "Design Systems" },
      { name: "Vite", context: "Modern Frontend Tooling" },
      { name: "HTML & CSS", context: "Semantic Markup & A11y" },
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend & Security",
    subtitle: "APIs, Auth, Middleware Hardening & Caching",
    iconName: "server",
    items: [
      { name: "Node.js", context: "Services & NPM SDKs" },
      { name: "Express.js", context: "APIs & Webhook Pipelines" },
      { name: "Go", context: "High-Throughput Services" },
      { name: "Python", context: "AI & Async Services" },
      { name: "FastAPI", context: "Async Typed Endpoints" },
      { name: "REST APIs & GraphQL", context: "Scalable Contracts" },
      { name: "Clerk / JWT / RBAC", context: "4-Role Access Control" },
      { name: "Helmet / CSRF / CORS", context: "API Security Hardening" },
      { name: "Rate Limiting & HPP", context: "Traffic & Param Protection" },
    ],
  },
  {
    id: "databases",
    index: "03",
    title: "Databases & Caching",
    subtitle: "Relational, Document, Cache & Vector Stores",
    iconName: "database",
    items: [
      { name: "PostgreSQL", context: "Relational Modeling & Index Tuning" },
      { name: "MongoDB", context: "Document Stores, Sync & Indexes" },
      { name: "Redis", context: "Low-Latency Caching" },
      { name: "Prisma", context: "Type-Safe ORM" },
      { name: "Pinecone", context: "Vector Indexing & Retrieval" },
    ],
  },
  {
    id: "ai-genai",
    index: "04",
    title: "Generative AI & Agentic AI",
    subtitle: "RAG Pipelines, Agents & Grounded Retrieval",
    iconName: "sparkles",
    items: [
      { name: "RAG", context: "Citation-Backed Pipelines" },
      { name: "AI Agents", context: "Autonomous Workflows" },
      { name: "LangChain", context: "Recursive Chunking & Chains" },
      { name: "LangGraph", context: "Stateful Agent Graphs" },
      { name: "OpenAI API", context: "Embeddings & Synthesis" },
      { name: "Embeddings & Vector Search", context: "Dense Similarity Matching" },
      { name: "Semantic Search", context: "Context-Aware Retrieval" },
      { name: "Prompt Engineering", context: "Confidence Fallbacks" },
    ],
  },
  {
    id: "cloud-devops",
    index: "05",
    title: "Cloud, DevOps & Infra",
    subtitle: "Compute, Storage, Reverse Proxies & CI/CD",
    iconName: "cloud",
    items: [
      { name: "AWS (EC2, S3)", context: "Compute & Object Storage" },
      { name: "Microsoft Azure", context: "Cloud Services" },
      { name: "Linux", context: "Production Server Ops" },
      { name: "Nginx & Caddy", context: "Reverse Proxy & Automated SSL" },
      { name: "Docker", context: "Containerized Delivery" },
      { name: "GitHub Actions (CI/CD)", context: "Automated Deployments" },
    ],
  },
  {
    id: "blockchain",
    index: "06",
    title: "Blockchain & Web3",
    subtitle: "Embedded Wallets & Decentralized Archival",
    iconName: "blocks",
    items: [
      { name: "Blockchain Integration", context: "On-Chain Workflows" },
      { name: "Thirdweb", context: "Embedded & Web3 Wallets" },
      { name: "Arweave", context: "Permanent Decentralized Backups" },
    ],
  },
  {
    id: "tools",
    index: "07",
    title: "Payments, Monitoring & Tools",
    subtitle: "Webhooks, Error Telemetry & Product Analytics",
    iconName: "wrench",
    items: [
      { name: "Razorpay", context: "HMAC Webhooks & Idempotent Locks" },
      { name: "Sentry", context: "SSR, API & Runtime Error Tracking" },
      { name: "PostHog", context: "Product Funnel Analytics" },
      { name: "Git & GitHub", context: "Version Control & Workflows" },
    ],
  },
];
