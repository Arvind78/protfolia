export type DeviceFormFactor = "desktop" | "tablet" | "mobile";

export interface ProjectScreenshot {
  id: string;
  device: DeviceFormFactor;
  title: string;
  caption: string;
  src?: string;
  mediaType?: "image" | "video";
  alt: string;
  placeholderLabel: string;
  expectedPath: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "api" | "ai" | "data" | "infra";
}

export interface ArchitectureFlow {
  title: string;
  summary: string;
  nodes: ArchitectureNode[];
  steps: string[];
}

export interface CaseStudyTradeoff {
  challenge: string;
  decision: string;
  outcome: string;
}

export interface NpmFlowStep {
  id: string;
  title: string;
  detail: string;
  metricBadge: string;
  terminalLine: string;
  lineType: "cmd" | "info" | "diff" | "success" | "telemetry";
}

export interface NpmPackageDemo {
  packageName: string;
  installCommand: string;
  usageTitle: string;
  codeSnippet: string;
  flowTitle: string;
  outputTitle: string;
  steps: NpmFlowStep[];
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  category: string;
  filterGroup: "fullstack" | "genai" | "npm";
  kind: "product" | "npm-package";
  roleScope: string;
  platforms: string[];
  featuredMetric?: string;
  accent: "lime" | "orange";
  shortDescription: string;
  problemStatement: string;
  solutionOverview: string;
  engineeringDecisions: string[];
  tradeoffs: CaseStudyTradeoff[];
  features: string[];
  technologies: string[];
  screenshots: ProjectScreenshot[];
  npmDemo?: NpmPackageDemo;
  architecture?: ArchitectureFlow;
  links: {
    github?: {
      url: string;
      label: string;
      verified: boolean;
    };
    live?: {
      url: string;
      label: string;
      verified: boolean;
    };
    npm?: {
      packageName: string;
      installCommand: string;
      url?: string;
      verified: boolean;
    };
  };
  openSourceMeta?: {
    packageName: string;
    language: string;
    installCommand: string;
    kind: string;
    highlights: string[];
  };
}

export const projects: ProjectItem[] = [
  {
    slug: "philblocks",
    index: "01",
    title: "PhilBlocks",
    category: "Multi-Platform School ERP",
    filterGroup: "fullstack",
    kind: "product",
    roleScope: "Full-Stack Web & Mobile Lead Engineer",
    platforms: ["Web Application", "Android", "iOS"],
    featuredMetric: "Lighthouse 5 → 97 • Accessibility 90",
    accent: "lime",
    shortDescription:
      "Multi-platform school ERP serving 4 user personas (School, Teachers, Students, Parents) across Web and iOS/Android with Razorpay fee workflows and Arweave archival.",
    problemStatement:
      "Educational institutions struggled with disconnected spreadsheets, slow legacy web portals (initial Lighthouse Performance 5), manual fee reconciliation, and fragmented communication across school admins, teachers, students, and parents.",
    solutionOverview:
      "Owned full-stack feature development across both Web and React Native (Expo) mobile platforms using Node.js, Go, PostgreSQL, MongoDB, AWS S3, Razorpay webhooks, and permanent decentralized archival via the custom fillblocks-client SDK.",
    engineeringDecisions: [
      "Serving 4 distinct user personas (School, Teachers, Students, Parents) via Clerk Auth, JWT sync webhooks, and granular RBAC.",
      "Delivered integrated attendance, assignments, academic sessions, AWS S3 document uploads, and Razorpay fee payments with HMAC verification & idempotent locks.",
      "Integrated permanent decentralized archival backups on Arweave using the custom fillblocks-client SDK alongside PostgreSQL & MongoDB.",
      "Improved Core Web Vitals and lifted Lighthouse Performance from 5 to 97 and Accessibility to 90 via route-level code splitting, lazy loading, and image optimization.",
    ],
    tradeoffs: [
      {
        challenge: "Unverified or duplicate Razorpay fee callbacks under flaky school networks.",
        decision: "Enforced HMAC-SHA256 webhook signature checks paired with idempotent transaction locks before issuing automated fee receipts.",
        outcome: "Eliminated double-settled fee ledgers while keeping parent checkout responsive.",
      },
      {
        challenge: "Bloated initial JavaScript bundle and slow renders (Lighthouse score 5).",
        decision: "Applied route-level code splitting, lazy loading for heavy dashboard modules, semantic landmarks, and image optimization.",
        outcome: "Achieved Lighthouse Performance 97 and Accessibility 90 in production audits.",
      },
    ],
    features: [
      "School management (4 Personas)",
      "Attendance & Academic sessions",
      "Assignments & AWS S3 uploads",
      "Razorpay webhook-backed fee payments",
      "Automated fee receipts",
      "Arweave archival via fillblocks-client",
      "Web + Android + iOS apps",
    ],
    technologies: [
      "React",
      "React Native",
      "Expo",
      "Node.js",
      "Go",
      "PostgreSQL",
      "MongoDB",
      "AWS S3",
      "Razorpay",
      "Arweave",
    ],
    screenshots: [
      {
        id: "philblocks-desktop-01",
        device: "desktop",
        title: "PhilBlocks Desktop — Screen 1",
        caption: "PhilBlocks school ERP desktop interface.",
        src: "/images/projects/philblocks/desktop/image.png",
        alt: "PhilBlocks school ERP desktop interface, screen 1",
        placeholderLabel: "PhilBlocks desktop screenshot",
        expectedPath: "/public/images/projects/philblocks/desktop/image.png",
      },
      {
        id: "philblocks-desktop-02",
        device: "desktop",
        title: "PhilBlocks Desktop — Screen 2",
        caption: "PhilBlocks school ERP desktop interface.",
        src: "/images/projects/philblocks/desktop/image2.png",
        alt: "PhilBlocks school ERP desktop interface, screen 2",
        placeholderLabel: "PhilBlocks desktop screenshot",
        expectedPath: "/public/images/projects/philblocks/desktop/image2.png",
      },
      {
        id: "philblocks-desktop-03",
        device: "desktop",
        title: "PhilBlocks Desktop — Screen 3",
        caption: "PhilBlocks school ERP desktop interface.",
        src: "/images/projects/philblocks/desktop/image3.png",
        alt: "PhilBlocks school ERP desktop interface, screen 3",
        placeholderLabel: "PhilBlocks desktop screenshot",
        expectedPath: "/public/images/projects/philblocks/desktop/image3.png",
      },
      {
        id: "philblocks-desktop-04",
        device: "desktop",
        title: "PhilBlocks Desktop — Screen 4",
        caption: "PhilBlocks school ERP desktop interface.",
        src: "/images/projects/philblocks/desktop/image4.png",
        alt: "PhilBlocks school ERP desktop interface, screen 4",
        placeholderLabel: "PhilBlocks desktop screenshot",
        expectedPath: "/public/images/projects/philblocks/desktop/image4.png",
      },
      {
        id: "philblocks-desktop-05",
        device: "desktop",
        title: "PhilBlocks Desktop — Screen 5",
        caption: "PhilBlocks school ERP desktop interface.",
        src: "/images/projects/philblocks/desktop/image5.png",
        alt: "PhilBlocks school ERP desktop interface, screen 5",
        placeholderLabel: "PhilBlocks desktop screenshot",
        expectedPath: "/public/images/projects/philblocks/desktop/image5.png",
      },
      {
        id: "philblocks-mobile-01",
        device: "mobile",
        title: "PhilBlocks Mobile — Screen 1",
        caption: "PhilBlocks mobile app interface.",
        src: "/images/projects/philblocks/mobile/image.png",
        alt: "PhilBlocks mobile app interface, screen 1",
        placeholderLabel: "PhilBlocks mobile screenshot",
        expectedPath: "/public/images/projects/philblocks/mobile/image.png",
      },
      {
        id: "philblocks-mobile-02",
        device: "mobile",
        title: "PhilBlocks Mobile — Screen 2",
        caption: "PhilBlocks mobile app interface.",
        src: "/images/projects/philblocks/mobile/image2.png",
        alt: "PhilBlocks mobile app interface, screen 2",
        placeholderLabel: "PhilBlocks mobile screenshot",
        expectedPath: "/public/images/projects/philblocks/mobile/image2.png",
      },
      {
        id: "philblocks-mobile-video",
        device: "mobile",
        title: "PhilBlocks Mobile App Intro",
        caption: "PhilBlocks mobile app introduction video.",
        src: "/images/projects/philblocks/mobile/videro-mobile%20app%20intro.webm",
        mediaType: "video",
        alt: "PhilBlocks mobile app introduction video",
        placeholderLabel: "PhilBlocks mobile app video",
        expectedPath: "/public/images/projects/philblocks/mobile/videro-mobile app intro.webm",
      },
    ],
    architecture: {
      title: "Multi-Platform ERP, Payments & Arweave Archival",
      summary:
        "Web and React Native clients authenticate via Clerk/JWT into hardened Node.js & Go APIs backed by PostgreSQL, MongoDB, AWS S3, Razorpay webhooks, and Arweave archival.",
      nodes: [
        {
          id: "clients",
          label: "Web & Mobile Apps",
          sublabel: "React + React Native (Expo)",
          layer: "client",
        },
        {
          id: "auth",
          label: "Auth & RBAC Layer",
          sublabel: "Clerk + JWT (4 Personas)",
          layer: "api",
        },
        {
          id: "services",
          label: "Node.js & Go APIs",
          sublabel: "Prisma + Redis + Hardening",
          layer: "api",
        },
        {
          id: "storage",
          label: "Data & Object Storage",
          sublabel: "PostgreSQL + MongoDB + S3",
          layer: "data",
        },
        {
          id: "settlement",
          label: "Payments & Archival",
          sublabel: "Razorpay Webhooks + Arweave",
          layer: "infra",
        },
      ],
      steps: [
        "School, Teacher, Student, and Parent clients authenticate via Clerk and attach role-scoped JWT claims.",
        "Hardened Node.js and Go endpoints manage attendance, assignments, sessions, and S3 uploads.",
        "Razorpay fee payments verify via HMAC signatures with idempotent locks and automated receipts.",
        "fillblocks-client delta-syncs MongoDB collections for permanent archival backups on Arweave.",
      ],
    },
    links: {
      live: {
        url: "https://philblocks.com",
        label: "philblocks.com",
        verified: true,
      },
      github: {
        url: "https://github.com/arvind78",
        label: "GitHub Profile",
        verified: true,
      },
    },
  },
  {
    slug: "playrz",
    index: "02",
    title: "Playrz",
    category: "Web3 Sports & Prediction Platform",
    filterGroup: "fullstack",
    kind: "product",
    roleScope: "Core Frontend & Web3 Integration Engineer",
    platforms: ["Web Application", "Mobile Responsive"],
    featuredMetric: "RemixJS + Thirdweb Embedded Wallets",
    accent: "orange",
    shortDescription:
      "Real-time Web3 sports feed and prediction platform featuring seamless Thirdweb embedded wallet onboarding and Sentry SSR/runtime monitoring.",
    problemStatement:
      "Mainstream sports fans face steep onboarding friction with traditional browser-extension Web3 wallets, causing drop-offs before reaching interactive prediction workflows.",
    solutionOverview:
      "Built core RemixJS and TypeScript frontend architecture with Thirdweb & Embedded Wallet authentication, real-time sports category feeds, interactive prediction flows, and Sentry monitoring for SSR hydration and runtime exceptions.",
    engineeringDecisions: [
      "Built core RemixJS architecture with nested routes and loaders for real-time sports category feeds.",
      "Implemented Web3 wallet authentication using Thirdweb & Embedded Wallets for frictionless user onboarding.",
      "Instrumented Sentry monitoring across SSR hydration boundaries and client/server runtime exceptions.",
    ],
    tradeoffs: [
      {
        challenge: "Wallet popups and seed-phrase setup blocked non-crypto sports fans.",
        decision: "Adopted Thirdweb Embedded Wallets alongside external Web3 connectors inside RemixJS auth routes.",
        outcome: "Users authenticate cleanly with familiar onboarding while retaining on-chain wallet capabilities.",
      },
      {
        challenge: "SSR hydration mismatches on live sports odds and wallet states.",
        decision: "Isolated client-only wallet hooks behind hydration-safe boundaries and added Sentry SSR/runtime telemetry.",
        outcome: "Immediate visibility into hydration warnings and client exceptions across releases.",
      },
    ],
    features: [
      "Web3 wallet authentication",
      "Real-time sports category feeds",
      "Interactive prediction flows",
      "Embedded wallet onboarding",
      "Sentry SSR & runtime monitoring",
    ],
    technologies: [
      "RemixJS",
      "React",
      "TypeScript",
      "Node.js",
      "Thirdweb",
      "Sentry",
    ],
    screenshots: [
      {
        id: "playrz-desktop-01",
        device: "desktop",
        title: "Playrz Desktop — Screen 1",
        caption: "Playrz sports and prediction platform desktop interface.",
        src: "/images/projects/playrz/desktop/image.png",
        alt: "Playrz desktop web interface, screen 1",
        placeholderLabel: "Playrz desktop screenshot",
        expectedPath: "/public/images/projects/playrz/desktop/image.png",
      },
      {
        id: "playrz-desktop-02",
        device: "desktop",
        title: "Playrz Desktop — Screen 2",
        caption: "Playrz sports and prediction platform desktop interface.",
        src: "/images/projects/playrz/desktop/image2.png",
        alt: "Playrz desktop web interface, screen 2",
        placeholderLabel: "Playrz desktop screenshot",
        expectedPath: "/public/images/projects/playrz/desktop/image2.png",
      },
      {
        id: "playrz-desktop-03",
        device: "desktop",
        title: "Playrz Desktop — Screen 3",
        caption: "Playrz sports and prediction platform desktop interface.",
        src: "/images/projects/playrz/desktop/image3.png",
        alt: "Playrz desktop web interface, screen 3",
        placeholderLabel: "Playrz desktop screenshot",
        expectedPath: "/public/images/projects/playrz/desktop/image3.png",
      },
      {
        id: "playrz-desktop-04",
        device: "desktop",
        title: "Playrz Desktop — Screen 4",
        caption: "Playrz sports and prediction platform desktop interface.",
        src: "/images/projects/playrz/desktop/image4.png",
        alt: "Playrz desktop web interface, screen 4",
        placeholderLabel: "Playrz desktop screenshot",
        expectedPath: "/public/images/projects/playrz/desktop/image4.png",
      },
      {
        id: "playrz-desktop-05",
        device: "desktop",
        title: "Playrz Desktop — Screen 5",
        caption: "Playrz sports and prediction platform desktop interface.",
        src: "/images/projects/playrz/desktop/image5.png",
        alt: "Playrz desktop web interface, screen 5",
        placeholderLabel: "Playrz desktop screenshot",
        expectedPath: "/public/images/projects/playrz/desktop/image5.png",
      },
      {
        id: "playrz-mobile-01",
        device: "mobile",
        title: "Playrz Mobile — Screen 1",
        caption: "Playrz mobile sports and prediction interface.",
        src: "/images/projects/playrz/mobile/image.png",
        alt: "Playrz mobile web interface",
        placeholderLabel: "Playrz mobile screenshot",
        expectedPath: "/public/images/projects/playrz/mobile/image.png",
      },
      {
        id: "playrz-mobile-video",
        device: "mobile",
        title: "Playrz Mobile App",
        caption: "Playrz mobile interface video.",
        src: "/images/projects/playrz/mobile/playrz-mobile.webm",
        mediaType: "video",
        alt: "Playrz mobile interface video",
        placeholderLabel: "Playrz mobile video",
        expectedPath: "/public/images/projects/playrz/mobile/playrz-mobile.webm",
      },
    ],
    architecture: {
      title: "Web3 Onboarding & Prediction Pipeline",
      summary:
        "RemixJS SSR/SPA client paired with Thirdweb embedded wallet abstraction, Node.js prediction APIs, and Sentry SSR/runtime monitoring.",
      nodes: [
        {
          id: "ui",
          label: "RemixJS Architecture",
          sublabel: "React + TypeScript Feeds",
          layer: "client",
        },
        {
          id: "wallet",
          label: "Thirdweb Auth",
          sublabel: "Embedded & Web3 Wallets",
          layer: "api",
        },
        {
          id: "api",
          label: "Prediction Workflows",
          sublabel: "Node.js Backend APIs",
          layer: "api",
        },
        {
          id: "telemetry",
          label: "Sentry Monitoring",
          sublabel: "SSR Hydration & Exceptions",
          layer: "infra",
        },
      ],
      steps: [
        "Users onboard seamlessly via Thirdweb Embedded Wallets or external Web3 wallets.",
        "RemixJS delivers real-time sports category feeds and interactive prediction flows.",
        "Node.js processes prediction submissions and synchronizes session state.",
        "Sentry captures SSR hydration mismatches and runtime exceptions in real time.",
      ],
    },
    links: {
      live: {
        url: "https://app.playrz.io",
        label: "app.playrz.io",
        verified: true,
      },
      github: {
        url: "https://github.com/arvind78",
        label: "GitHub Profile",
        verified: true,
      },
    },
  },
  {
    slug: "rag-assistant",
    index: "03",
    title: "Document Q&A Assistant",
    category: "Generative AI / Citation-Backed RAG Engine",
    filterGroup: "genai",
    kind: "product",
    roleScope: "GenAI & Backend Pipeline Engineer",
    platforms: ["Web Interface", "Async FastAPI"],
    featuredMetric: "Source Citations + Confidence Fallbacks",
    accent: "lime",
    shortDescription:
      "End-to-end document ingestion and semantic Q&A service powered by LangChain, OpenAI embeddings, Pinecone vector retrieval, and async FastAPI endpoints.",
    problemStatement:
      "Standard LLM chat interfaces hallucinate unsupported answers and lack verifiable traceability when querying technical documents or private knowledge bases.",
    solutionOverview:
      "Built an end-to-end document ingestion and semantic Q&A service using Python, async FastAPI, LangChain recursive chunking, OpenAI embeddings, and Pinecone vector retrieval—enforcing source-level citations and confidence-threshold fallbacks.",
    engineeringDecisions: [
      "Used recursive chunking with LangChain to preserve context across document sections prior to OpenAI embedding generation.",
      "Indexed dense vector embeddings inside Pinecone for low-latency semantic retrieval.",
      "Reduced unsupported answers by enforcing source-level citations and confidence-threshold fallbacks exposed via async FastAPI endpoints.",
    ],
    tradeoffs: [
      {
        challenge: "Fixed-size chunking cuts mid-sentence across tables and headings.",
        decision: "Configured LangChain recursive text splitting with calibrated overlap and source metadata retention.",
        outcome: "Higher semantic cohesion during top-k Pinecone lookup and exact citation mapping.",
      },
      {
        challenge: "LLM fabricating plausible answers when retrieved context is weak.",
        decision: "Added a similarity confidence gate prior to prompt synthesis that triggers an explicit abstention fallback.",
        outcome: "Reduced unsupported answers and surfaced verifiable source-level citations.",
      },
    ],
    features: [
      "Document ingestion pipeline",
      "Recursive chunking",
      "OpenAI vector embeddings",
      "Pinecone semantic retrieval",
      "Source-level citation answers",
      "Confidence-threshold fallbacks",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "OpenAI API",
      "Pinecone",
    ],
    screenshots: [
      {
        id: "rag-desktop-chat",
        device: "desktop",
        title: "AI Chat & Citation Interface",
        caption: "Conversational Q&A workspace displaying grounded answers and source-level citations.",
        alt: "Document Q&A Assistant chat interface screenshot placeholder",
        placeholderLabel: "Add Document Q&A AI chat screenshot here",
        expectedPath: "/public/images/projects/rag-assistant/desktop/chat-ui.png",
      },
      {
        id: "rag-desktop-upload",
        device: "tablet",
        title: "Document Ingestion Interface",
        caption: "Upload workflow showing recursive chunking and Pinecone vector index ingestion.",
        alt: "Document Q&A Assistant upload interface screenshot placeholder",
        placeholderLabel: "Add Document upload interface screenshot here",
        expectedPath: "/public/images/projects/rag-assistant/desktop/upload-ui.png",
      },
      {
        id: "rag-mobile-chat",
        device: "mobile",
        title: "Mobile Query View",
        caption: "Responsive mobile reading layout with source citation references.",
        alt: "Document Q&A Assistant mobile screenshot placeholder",
        placeholderLabel: "Add Document Q&A mobile screenshot here",
        expectedPath: "/public/images/projects/rag-assistant/mobile/chat-mobile.png",
      },
    ],
    architecture: {
      title: "Citation-Backed RAG Ingestion & Retrieval Pipeline",
      summary:
        "Async FastAPI service separating recursive document chunking/indexing from confidence-gated Pinecone semantic retrieval and citation-backed synthesis.",
      nodes: [
        {
          id: "ingest",
          label: "Async FastAPI",
          sublabel: "Document Upload & Query API",
          layer: "client",
        },
        {
          id: "chunk",
          label: "Recursive Chunking",
          sublabel: "LangChain Splitters",
          layer: "ai",
        },
        {
          id: "embed",
          label: "Embeddings & Vector DB",
          sublabel: "OpenAI + Pinecone Index",
          layer: "data",
        },
        {
          id: "gate",
          label: "Confidence Gate",
          sublabel: "Threshold Fallback Guard",
          layer: "ai",
        },
        {
          id: "answer",
          label: "Source-Cited Answer",
          sublabel: "Grounded LLM Synthesis",
          layer: "client",
        },
      ],
      steps: [
        "Documents arrive at async FastAPI endpoints and pass through LangChain recursive chunking.",
        "Chunks are embedded via OpenAI API and stored in Pinecone with source metadata.",
        "Incoming questions run semantic vector search against Pinecone.",
        "Low-similarity queries trigger confidence-threshold fallbacks; passing matches return source-cited answers.",
      ],
    },
    links: {
      github: {
        url: "https://github.com/arvind78",
        label: "GitHub Profile",
        verified: true,
      },
    },
  },
  {
    slug: "fillblocks-client",
    index: "04",
    title: "fillblocks-client",
    category: "Published Open Source SDK",
    filterGroup: "npm",
    kind: "npm-package",
    roleScope: "Package Author & Maintainer",
    platforms: ["NPM Package", "Node.js", "TypeScript"],
    featuredMetric: "Delta-Diff MongoDB → Arweave Sync",
    accent: "orange",
    shortDescription:
      "Published TypeScript/JS SDK syncing MongoDB collections to Arweave using delta diff detection (uploading only modified records), CRON scheduling, and CPU/memory telemetry.",
    problemStatement:
      "Archiving full MongoDB collections to decentralized Arweave storage on every backup cycle wastes bandwidth, compute, and permanent storage costs.",
    solutionOverview:
      "Published a TypeScript/JS SDK that computes record-level delta diffs, uploads only modified documents to Arweave on a CRON schedule, and emits process CPU and memory telemetry—deployed in production archival backups for PhilBlocks.",
    engineeringDecisions: [
      "Implemented deterministic delta diff detection so only newly modified MongoDB records upload to Arweave.",
      "Built-in CRON scheduling automates unattended decentralized archival runs.",
      "Added CPU and memory telemetry instrumentation to track synchronization resource footprint.",
    ],
    tradeoffs: [
      {
        challenge: "Full collection snapshots repeatedly pay Arweave upload costs for unchanged documents.",
        decision: "Added deterministic hash/delta comparison against the previous sync checkpoint before serialization.",
        outcome: "Only newly created or modified records hit Arweave storage.",
      },
      {
        challenge: "Silent background CRON jobs can spike Node.js memory on large collections.",
        decision: "Instrumented per-run CPU & heap/RSS telemetry output inside the SDK lifecycle.",
        outcome: "Operators observe exact runtime footprint after every scheduled sync.",
      },
    ],
    features: [
      "MongoDB collection synchronization",
      "Delta diff detection",
      "Upload only modified records",
      "CRON scheduling",
      "CPU and memory telemetry",
    ],
    technologies: ["TypeScript", "Node.js", "MongoDB", "Arweave"],
    screenshots: [],
    npmDemo: {
      packageName: "fillblocks-client",
      installCommand: "npm install fillblocks-client",
      usageTitle: "SDK Initialization & Scheduled Sync",
      codeSnippet: `import { FillBlocksClient } from "fillblocks-client";

const client = new FillBlocksClient({
  mongoUri: process.env.MONGO_URI!,
  collections: ["students", "fee_receipts"],
  cron: "0 */6 * * *",
  telemetry: true,
});

await client.startSync();`,
      flowTitle: "Animated Package Execution Flow",
      outputTitle: "Animated Runtime & Telemetry Output",
      steps: [
        {
          id: "cron",
          title: "01. CRON Trigger",
          detail: "Schedule fires sync job",
          metricBadge: "0 */6 * * *",
          terminalLine: "[fillblocks:cron] Triggered scheduled archival cycle",
          lineType: "cmd",
        },
        {
          id: "mongo",
          title: "02. MongoDB Scan",
          detail: "Read target collections",
          metricBadge: "students + receipts",
          terminalLine: "[fillblocks:mongo] Connected & indexed 2 collections",
          lineType: "info",
        },
        {
          id: "diff",
          title: "03. Delta Diff",
          detail: "Isolate modified records",
          metricBadge: "changed only",
          terminalLine: "[fillblocks:diff] Unchanged skipped -> uploading modified records only",
          lineType: "diff",
        },
        {
          id: "arweave",
          title: "04. Arweave Commit",
          detail: "Permanent archival upload",
          metricBadge: "Arweave TX",
          terminalLine: "[fillblocks:arweave] Committed delta batch to decentralized storage",
          lineType: "success",
        },
        {
          id: "telemetry",
          title: "05. Telemetry",
          detail: "Report CPU & memory",
          metricBadge: "CPU + RSS",
          terminalLine: "[fillblocks:telemetry] Sampled process CPU & memory usage | cycle complete",
          lineType: "telemetry",
        },
      ],
    },
    architecture: {
      title: "Incremental MongoDB → Arweave Sync Loop",
      summary:
        "CRON-triggered Node.js SDK scans MongoDB collections, detects delta diffs, uploads only modified records to Arweave, and emits CPU/memory telemetry.",
      nodes: [
        {
          id: "cron",
          label: "CRON Scheduler",
          sublabel: "Automated Sync Trigger",
          layer: "infra",
        },
        {
          id: "mongo",
          label: "MongoDB Reader",
          sublabel: "Collection Scan",
          layer: "data",
        },
        {
          id: "diff",
          label: "Delta Diff Engine",
          sublabel: "Modified Records Only",
          layer: "api",
        },
        {
          id: "arweave",
          label: "Arweave Uploader",
          sublabel: "Decentralized Backup",
          layer: "infra",
        },
        {
          id: "telemetry",
          label: "Runtime Telemetry",
          sublabel: "CPU & Memory Metrics",
          layer: "client",
        },
      ],
      steps: [
        "CRON scheduler invokes MongoDB collection synchronization at configured intervals.",
        "Delta diff engine isolates only records modified since the previous checkpoint.",
        "Modified records commit permanently to Arweave decentralized storage.",
        "SDK logs CPU and memory telemetry metrics for operational monitoring.",
      ],
    },
    links: {
      github: {
        url: "https://github.com/arvind78",
        label: "Author GitHub",
        verified: true,
      },
      npm: {
        packageName: "fillblocks-client",
        installCommand: "npm install fillblocks-client",
        verified: false,
      },
    },
    openSourceMeta: {
      packageName: "fillblocks-client",
      language: "TypeScript / JavaScript",
      installCommand: "npm install fillblocks-client",
      kind: "Published Open Source SDK",
      highlights: [
        "Delta diff detection uploading only modified MongoDB records",
        "Built-in CRON scheduling and CPU/memory telemetry",
      ],
    },
  },
  {
    slug: "random-char-gen",
    index: "05",
    title: "random-char-gen",
    category: "Open Source NPM Package",
    filterGroup: "npm",
    kind: "npm-package",
    roleScope: "Package Author & Maintainer",
    platforms: ["NPM Package", "TypeScript", "Zero-Dependency"],
    featuredMetric: "Zero-Dependency Token Utility",
    accent: "lime",
    shortDescription:
      "Authored and published zero-dependency TypeScript/Node.js utility package for secure random character and token generation.",
    problemStatement:
      "Lightweight token generation tasks frequently pull unnecessary transitive dependencies or rely on non-configurable helper snippets.",
    solutionOverview:
      "Authored and published a zero-dependency TypeScript utility package designed for secure random character and token generation across Node.js and web applications.",
    engineeringDecisions: [
      "Zero external runtime dependencies for minimal footprint and clean supply-chain hygiene.",
      "TypeScript-first API surface with ergonomic token length and character-set controls.",
    ],
    tradeoffs: [
      {
        challenge: "Third-party string helpers introduce large dependency trees for simple token needs.",
        decision: "Built strictly on native runtime primitives with zero external dependencies.",
        outcome: "Minimal install weight and predictable TypeScript typing.",
      },
    ],
    features: [
      "Zero-dependency utility package",
      "Secure random token generation",
    ],
    technologies: ["TypeScript", "Node.js"],
    screenshots: [],
    npmDemo: {
      packageName: "random-char-gen",
      installCommand: "npm install random-char-gen",
      usageTitle: "Zero-Dependency Token Generation",
      codeSnippet: `import { generateToken } from "random-char-gen";

const apiKey = generateToken({
  length: 24,
  uppercase: true,
  numbers: true,
  symbols: false,
});`,
      flowTitle: "Animated Package Execution Flow",
      outputTitle: "Animated Output Result Diagram",
      steps: [
        {
          id: "config",
          title: "01. Parse Options",
          detail: "Length & charset rules",
          metricBadge: "length: 24",
          terminalLine: "[random-char-gen] Config validated: length=24, charset=alphanumeric",
          lineType: "cmd",
        },
        {
          id: "entropy",
          title: "02. Crypto Entropy",
          detail: "Native CSPRNG bytes",
          metricBadge: "0 deps",
          terminalLine: "[random-char-gen] Sampling native cryptographic random bytes",
          lineType: "info",
        },
        {
          id: "map",
          title: "03. Uniform Mapping",
          detail: "Unbiased character pick",
          metricBadge: "strict TS",
          terminalLine: "[random-char-gen] Mapping byte indices across configured character pool",
          lineType: "diff",
        },
        {
          id: "token",
          title: "04. Token Output",
          detail: "Return generated token",
          metricBadge: "24 chars",
          terminalLine: "[random-char-gen] Output -> 'K9M4X7Q2R8V3P6N1W5J8T4B2'",
          lineType: "success",
        },
      ],
    },
    architecture: {
      title: "Zero-Dependency Token Generation Flow",
      summary:
        "Configuration options pass through native cryptographic randomness and unbiased character-set mapping to emit typed random tokens with zero external dependencies.",
      nodes: [
        {
          id: "opts",
          label: "Options Input",
          sublabel: "Length & Charset Flags",
          layer: "client",
        },
        {
          id: "csprng",
          label: "Native Entropy",
          sublabel: "Crypto Random Source",
          layer: "api",
        },
        {
          id: "pool",
          label: "Character Mapper",
          sublabel: "Zero-Dependency Pool",
          layer: "data",
        },
        {
          id: "result",
          label: "Typed Token",
          sublabel: "String Output",
          layer: "infra",
        },
      ],
      steps: [
        "Caller supplies desired token length and character-set constraints.",
        "Native cryptographic random source generates uniform byte indices.",
        "Indices map cleanly onto the allowed character pool without third-party dependencies.",
        "Returns a strictly typed token string ready for IDs, invite codes, or session tokens.",
      ],
    },
    links: {
      github: {
        url: "https://github.com/arvind78",
        label: "Author GitHub",
        verified: true,
      },
      npm: {
        packageName: "random-char-gen",
        installCommand: "npm install random-char-gen",
        verified: false,
      },
    },
    openSourceMeta: {
      packageName: "random-char-gen",
      language: "TypeScript",
      installCommand: "npm install random-char-gen",
      kind: "Open Source Utility",
      highlights: [
        "Zero runtime dependencies",
        "Secure random token and character generation",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
