export interface ProjectImage {
  src: string
  width: number
  height: number
  alt: string
  fallback?: boolean
}

export interface Project {
  slug: string
  title: string
  description: string
  longDescription?: string
  image: ProjectImage
  technologies: string[]
  period: string
  role: string
  status: string
  category: string
  updated?: string
  relatedArticleSlugs: string[]
  liveUrl?: string
  githubUrl?: string
}

const RELATED_ARTICLES: Record<string, string[]> = {
  "adam-ai": [
    "document-matching-strategies",
    "shadow-run-before-the-switch",
    "idempotency-key-scope",
    "automation-no-op-rare-paths",
    "recovery-path-invariants",
    "rehearsability-production-writes",
    "detecting-missing-records-census",
    "read-criterion-not-label",
    "pairing-vs-prompt-injection",
    "removing-a-gate-is-a-first-execution",
    "implementer-sandbox-verification-boundary",
    "lookalike-instrument-correlated-error",
    "react-pdf-only-looks-like-css",
    "two-way-google-sheets-sync-overwrites-edits",
    "self-host-trigger-dev-vs-cloud-cost",
    "deploy-stops-halfway-make-state-valid",
    "timeout-every-run-design-nobody-chose",
    "unattended-upgrades-kernel-never-rebooted",
    "running-service-says-nothing-about-next-start",
    "read-outlasts-live-source-second-pass",
    "ai-extraction-label-is-a-guess",
    "classify-by-content-not-name",
    "baseline-starting-commit-before-change",
    "relayed-failure-nearest-label",
  ],
  repsshield: [
    "working-function-proves-only-paths-reached",
    "nothing-re-reads-deploy-time-values",
    "llm-provider-failover",
    "config-pointing-outside-your-repo",
    "pairing-vs-prompt-injection",
    "cloudflare-workers-static-assets-range-requests",
  ],
  "water-billing-system": [
    "offline-first-laravel",
    "flutter-on-device-sms-outbox",
    "laravel-scheduler-catch-up-office-hours",
    "utility-billing-ledger",
    "permanently-red-suite-is-camouflage",
    "parallel-ai-agents-locks-not-agreements",
    "person-gates-hang-unattended-jobs",
    "correct-ledger-wrong-billing-statement",
    "authorization-testing-least-privilege",
    "controls-with-one-possible-answer",
    "submission-set-not-viewport",
    "implementer-sandbox-verification-boundary",
    "lookalike-instrument-correlated-error",
    "agentic-coding-101",
    "laravel-route-redirect-every-verb-query-string",
    "late-penalty-part-paid-bill-base",
    "deploy-stops-halfway-make-state-valid",
    "php-memory-limit-ignored-artisan-test",
    "running-service-says-nothing-about-next-start",
    "baseline-starting-commit-before-change",
    "two-holders-one-name-nearer-answers",
    "bulk-screens-production-counts",
  ],
  "swiss-energy-platform-suite": [
    "document-matching-strategies",
    "missing-settlement-is-not-unpaid",
    "websocket-heartbeat-half-open-failover",
    "detecting-missing-records-census",
    "read-criterion-not-label",
  ],
  "personal-budget-finance-manager": [
    "authorization-testing-least-privilege",
    "reconcilers-not-single-source-of-truth",
    "config-pointing-outside-your-repo",
    "react-pdf-only-looks-like-css",
  ],
  "niko-kuechenbau": ["fabrication-is-the-claim-not-the-technique"],
  "niko-immobilienmakler": ["fabrication-is-the-claim-not-the-technique"],
  "kai-assistant": [
    "pairing-vs-prompt-injection",
    "config-pointing-outside-your-repo",
    "systemd-environmentfile-inline-comment",
  ],
  "serverless-erp-backend": [
    "fastapi-erp-terraform-aws-lambda",
    "derive-invoice-payment-status-from-ledger",
    "bir-vat-withholding-purchase-orders",
    "firebase-email-verified-enforce-at-api",
    "cloudfront-signed-urls-delete-does-not-revoke",
    "idempotency-key-scope",
    "working-function-proves-only-paths-reached",
    "config-pointing-outside-your-repo",
    "rehearsability-production-writes",
    "scoped-results-never-name-their-scope",
    "generators-are-tested-by-the-second-run",
    "store-with-no-removal-path",
    "approvals-expire-with-their-premise",
    "read-criterion-not-label",
    "leaving-cloudesk",
    "agentic-coding-101",
    "deploy-stops-halfway-make-state-valid",
  ],
  memberpulse: ["leaving-cloudesk"],
}

export const PROJECTS: Project[] = [
  {
    slug: "serverless-erp-backend",
    title: "Serverless ERP Backend (Python on AWS Lambda)",
    description:
      "Serverless backend for a mobile and web ERP that replaces a legacy low-code system. Ten Python 3.14 API modules run as separate AWS Lambda functions behind API Gateway, with a Firebase token authorizer, tenant-aware routing to PostgreSQL, CloudFront-signed media, and Terraform for every module.",
    longDescription: `
      The backend for a mobile and web ERP covering sales, delivery, accounting, purchasing, and inventory, built to replace a legacy low-code system. I led backend development in a small team, from data model and API design through deployment and production verification.

      **Architecture:**

      • **Ten API modules** (CRM, Delivery, Accounting, Purchasing, Inventory, Auth, Logs, Media, Wiki, and Task), each its own Lambda function and API Gateway REST API, sharing one core package for permissions, idempotency, and audit
      • **Firebase token authorizer** that verifies the ID token on every request, plus a tenant lookup that hands each module a trusted tenant context for selecting its database
      • **Supporting services**: a queued notification sender and worker for email, SMS, chat, and push, and a keep-warm trigger
      • **Terraform throughout**: one root per module and per supporting service, seventeen in all

      **Engineering decisions:**

      • **A role without view permission gets 404, not 403**, so the API never confirms that a record exists to someone who cannot see it
      • **Idempotency keys on money writes**, scoped to the target record as well as the payload, so a replay cannot answer for a different invoice
      • **Invoice payment status is derived from the payment ledger** after every payment, reversal, and discount, never set by an endpoint
      • **Tax amounts are stored when a purchase order is written**, so an approved order keeps the figures it was approved with
      • **One media module is the only signer and writer** for every module's images, served through CloudFront signed URLs
      • **Verified email enforced in the API on every request**, with a named 401 rather than the gateway's generic deny

      **Verification:**

      More than 1,800 unit tests and more than 900 integration tests against a real PostgreSQL database. Release checks run the production API collections and direct curl requests against the live gateways.
    `,
    image: {
      src: "/images/projects/serverless-erp-backend.webp",
      width: 1600,
      height: 900,
      alt: "Architecture diagram of the serverless ERP backend: mobile and web clients, API Gateway, a token authorizer and tenant lookup, ten module Lambdas, and PostgreSQL, S3 with CloudFront, and notifications",
    },
    technologies: [
      "Python 3.14",
      "FastAPI",
      "AWS Lambda",
      "API Gateway",
      "PostgreSQL",
      "SQLAlchemy Core",
      "Alembic",
      "Terraform",
      "Firebase Auth",
      "CloudFront",
    ],
    period: "Jul 2026 – Sep 2026",
    role: "Lead Backend Developer",
    status: "Live Production",
    category: "Backend Platform",
    relatedArticleSlugs: RELATED_ARTICLES["serverless-erp-backend"],
  },
  {
    slug: "niko-immobilienmakler",
    title: "Niko Immobilienmakler (Swiss Real Estate Brokerage Site)",
    description:
      "German-language Astro static site for a Swiss real estate brokerage operating in the Ostschweiz, on the Côte d'Azur, and on the Costa del Sol. Eight office location pages and two commercial-property pages, built under a hard no-fabrication rule covering every trust signal on the site.",
    longDescription: `
      A German-language brochure and lead-generation site for a Swiss real estate brokerage, built as an Astro static export and deployed to the client's shared hosting.

      **Structure:**

      • **Eight office location pages** covering five Ostschweiz towns plus Nizza, Cannes, and Marbella, each with locally specific content rather than templated boilerplate
      • **Two dedicated commercial-property pages** for Zürich and St. Gallen, separating the Gewerbeimmobilien offering from residential brokerage
      • **Eleven indexed pages**, with the legal pages served but deliberately excluded from search

      **Architecture:**

      • **Static by default** — no SSR, no adapter, no database. The single dynamic file is a PHP contact endpoint carrying a honeypot, a submission timing check, and per-IP rate limiting
      • **Docker-only builds** against a committed lockfile, so the host toolchain cannot affect output
      • **rsync deployment over SSH** with the server-side form rate-limiter state explicitly preserved across releases

      **Content integrity:**

      The project runs under a hard no-fabrication constraint. No invented testimonials, review counts, years in business, or transaction figures. Where client-supplied data was missing it shipped as a visible placeholder rather than as plausible-looking filler, so nothing on the page asserts a fact nobody verified.
    `,
    image: {
      src: "/images/projects/niko-immobilienmakler.webp",
      width: 1440,
      height: 900,
      alt: "Niko Immobilienmakler real estate brokerage website home page",
    },
    technologies: [
      "Astro 7",
      "Tailwind CSS v4",
      "TypeScript",
      "PHP",
      "Docker",
      "JSON-LD",
      "rsync / SSH",
    ],
    period: "Aug 2026",
    role: "Solo Developer",
    status: "Live Production",
    category: "Marketing Site",
    relatedArticleSlugs: RELATED_ARTICLES["niko-immobilienmakler"],
    liveUrl: "https://niko-immobilienmakler.com",
  },
  {
    slug: "niko-kuechenbau",
    title: "Niko Küchenbau (Swiss Kitchen Studio Site)",
    description:
      "German-language Astro static site for a Swiss kitchen company covering design, production, and installation. 23 pages spanning ten service-area towns, six service pages, and four kitchen-type pages, with a hardened PHP contact endpoint and a Docker-only build deployed by rsync to shared hosting.",
    longDescription: `
      A German-language brochure and lead-generation site for a Swiss kitchen studio handling the full lifecycle: design, production, and installation. Built as a deliberate sibling of the brokerage site above, sharing its palette, layout language, and toolchain.

      **Architecture:**

      • **23 static pages** exported by Astro with no SSR, no adapter, and no database, covering ten service-area towns, six service pages, and four kitchen-type pages
      • **Hardened contact endpoint** — a single PHP file carrying a honeypot field, a three-second submission timing check, and a per-IP hourly rate limit, verified end to end from a real browser submission through to inbox delivery
      • **Docker-only toolchain**, with deployment by rsync over SSH and the server-side rate-limiter state excluded from deletion on every release

      **Local search modelling:**

      • **One organisation entity with an explicit service area**, rather than one local-business node per town. The business serves every one of those towns from a single address, and per-town business nodes would each require a street address that does not exist
      • **Real municipality names and locally specific content** on every area page, with the map centred on the town rather than dropping a street-level pin where there is no premises
      • **No invented address, review count, or testimonial** anywhere in the copy or the structured data

      **Content integrity:**

      Example imagery is licensed and worded as illustration rather than as the studio's own completed work, with authorship claims kept out of both the visible copy and the machine-readable markup. The distinction is enforced by a build flag named after the fact it describes rather than after the intent behind it.
    `,
    image: {
      src: "/images/projects/niko-kuechenbau.webp",
      width: 1440,
      height: 900,
      alt: "Niko Küchenbau kitchen studio website home page",
    },
    technologies: [
      "Astro 7",
      "Tailwind CSS v4",
      "TypeScript",
      "PHP",
      "Docker",
      "JSON-LD",
      "rsync / SSH",
    ],
    period: "Aug 2026",
    role: "Solo Developer",
    status: "Live Production",
    category: "Marketing Site",
    relatedArticleSlugs: RELATED_ARTICLES["niko-kuechenbau"],
    liveUrl: "https://niko-kuechenbau.ch",
  },
  {
    slug: "kai-assistant",
    title: "Kai (Self-Hosted AI Operations Assistant)",
    description:
      "A personal business-operations agent built on the Hermes Agent framework, self-hosted on a VPS with inference served by NVIDIA Build. Triages email, manages calendar, drafts outreach for review, and searches the web through a self-hosted metasearch instance, across 27 tools and 86 skills governed by a draft-by-default approval policy.",
    longDescription: `
      Kai is a self-hosted AI operations assistant, built to run business admin rather than to write code. It is a working demonstration of how I think an autonomous agent should be scoped when it holds real credentials and reads untrusted content.

      **Capabilities:**

      • **Email triage and calendar management** through an MCP tool router with managed authentication
      • **Outreach drafting** for human review, never autonomous sending
      • **Web search** grounded by a self-hosted, keyless metasearch instance running alongside the agent
      • **Reachable over a messaging channel** bound to a single authorised identity, plus a web dashboard for session history

      **Operational design:**

      • **Reboot-proof deployment** on a VPS, supervised by systemd with lingering user services, so the agent and its search backend both survive a restart without intervention
      • **Inference through NVIDIA Build**, with a primary model and two fallbacks, benchmarked from the deployment target rather than from a laptop. Availability differs by region, and a retired model identifier fails silently behind a working fallback chain, so the chain is re-verified from the VPS itself
      • **Reverse proxy with automatic HTTPS** in front of the dashboard, with the host firewalled to the ports actually in use

      **Capability boundary, which is the point of the project:**

      The agent runs a broad toolset: 27 tools and 86 skills across 15 categories, including file access, code execution, browser and computer use, task delegation, scheduled jobs, and persistent memory. That breadth is what makes the boundary question real rather than theoretical.

      The governing principle is that authenticating who may message an agent says nothing about what that agent is talked into doing by the untrusted content it reads, and reading untrusted content is the entire job. So the controls that carry weight are the ones on the action rather than on the channel: a draft-by-default persona that requires explicit approval before anything is sent, a messaging channel bound to a single authorised identity, and a standing rule that new capability arrives as a narrow purpose-built skill behind a review gate rather than as another general-purpose tool.
    `,
    image: {
      src: "/images/projects/kai-assistant.webp",
      width: 1606,
      height: 854,
      alt: "Kai running on the Hermes Agent terminal interface, listing available tools, skills, and connected MCP servers",
    },
    technologies: [
      "Hermes Agent",
      "NVIDIA Build",
      "Python",
      "MCP",
      "SearXNG",
      "Docker",
      "systemd",
      "Caddy",
    ],
    period: "Jul 2026 – Present",
    role: "Solo Developer",
    status: "Deployed",
    category: "AI Agent",
    relatedArticleSlugs: RELATED_ARTICLES["kai-assistant"],
  },
  {
    slug: "adam-ai",
    title: "Adam AI (Multi-Tenant Document Intelligence SaaS)",
    description:
      "B2B platform enabling tenants to subscribe to document-processing modules, commission custom pipelines, and publish to a Module Store. Agentic AI pipelines with 8 comparison algorithms power schema auto-detection, live extraction preview, and Gemini-driven matching rules for the first tenant -- a Swiss energy client operating a petrol station group.",
    longDescription: `
      Adam AI is a multi-tenant B2B document intelligence SaaS platform that enables tenants to subscribe to document-processing modules, commission custom pipelines, and publish to a Module Store. Built for the first tenant -- a Swiss energy client operating a petrol station group.

      **Architecture & Scale:**

      • **Module Marketplace** — tenants subscribe to capabilities, commission custom modules, and publish to the Module Store for cross-tenant distribution
      • **Agentic AI Pipelines** — 8 comparison algorithms power document matching with configurable tolerance, multi-pass strategies, and 3-way verification
      • **AI-Powered Configuration** — schema auto-detection, live extraction preview, and Gemini-driven matching rules eliminate manual setup

      **Key Capabilities:**

      • **Document Processing Pipelines** — Automated ingestion, classification, and extraction across invoices, pickup slips, delivery notes, and purchase orders
      • **Smart Matching Engine** — Reconciles documents across multiple companies and stations with per-tenant algorithm configuration
      • **Live Extraction Preview** — Real-time feedback loop where users see extraction results before committing pipeline configurations
      • **Multi-Tenant Isolation** — Each tenant operates in a fully isolated environment with independent module subscriptions and data boundaries

      **Technical Stack:**

      TanStack Start with React 19, TypeScript, PostgreSQL 16 with Drizzle ORM, Trigger.dev v4 for background jobs, LlamaCloud for document AI, Google Gemini for intelligent matching, Cloudflare R2 for storage and Email Workers for notifications, Better Auth for authentication, and Bun as the runtime.

      **Impact:**

      Transforms manual document reconciliation into an automated, tenant-configurable intelligence platform -- enabling non-technical users to build and deploy document processing workflows through AI-assisted configuration rather than custom development.
    `,
    image: {
      src: "/images/projects/adam-ai.webp",
      width: 1891,
      height: 589,
      alt: "Adam AI document intelligence platform screenshot",
    },
    technologies: [
      "TanStack Start",
      "React 19",
      "TypeScript",
      "PostgreSQL 16",
      "Drizzle ORM",
      "Trigger.dev v4",
      "LlamaCloud",
      "Google Gemini",
      "Cloudflare R2",
      "Better Auth",
      "Bun",
    ],
    period: "Jan 2026 – Present",
    role: "Lead Developer",
    status: "Live Production",
    category: "SaaS Platform",
    relatedArticleSlugs: RELATED_ARTICLES["adam-ai"],
    liveUrl: "https://adamai.ch",
  },
  {
    slug: "swiss-energy-platform-suite",
    title: "Swiss Energy Platform Suite",
    description:
      "Consolidated 20 services and 6 financial matching engines serving a Swiss petrol station group. Daily orchestration reconciles pickup slips, invoices, purchases, and delivery notes across 4 companies and 8 stations. Includes a WhatsApp AI document classification pipeline and wholesale invoice generation.",
    longDescription: `
      The Swiss Energy Platform Suite consolidates 20 services and 6 financial matching engines serving a Swiss petrol station group. It automates the reconciliation of pickup slips, invoices, purchases, and delivery notes across 4 companies (CICA, SOCAR, LANDI, MINEROL) and 8 petrol stations.

      **Services Architecture:**

      • **20 Services** organized into 5 categories: Document Matching (10), Data Management (2), Reporting (3), Orchestration (2), and Automation (3)
      • **6 Financial Matching Engines** — Each reconciles transactions between a specific payment terminal system and its settlement provider (KSW-WorldLine, KSW-Post, Hectronic-TWINT, Hectronic-Post, Traffitec-Post, Traffitec-Nexi)
      • **10 Matching Algorithms** — tailored per company with varying criteria (group matching, direct matching, two-pass, delta-based, 3-way verification)

      **Key Capabilities:**

      • **Daily Matching Orchestrator** — Runs all 12 operations sequentially: duplicate cleanup, 4 pickup/invoice matchings, 3 pickup/purchase matchings, invoice/purchase reconciliation, 3-way verification, station reports, and inventory summaries
      • **WhatsApp AI Pipeline** — Automated document classification that fetches WhatsApp group images, classifies documents using AI, and routes them via email with attachments
      • **Wholesale Invoice Generator** — Generates invoices with PDF creation, QR bills, automatic numbering, and VAT calculation
      • **Transaction Reconciliation** — Multi-tier matching with Swiss financial format handling, duplicate prevention, and tolerance-based matching across 3 terminal systems and 4 settlement providers

      **Infrastructure:**

      Self-hosted on Hetzner VPS with PM2 process management, node-cron scheduling, MongoDB for state tracking, and GitHub Actions CI/CD. All document data flows through Google Sheets API with dynamic column lookup.

      **Impact:**

      Replaced manual document reconciliation and financial transaction matching across thousands of records, serving as the operational backbone for the company's entire document processing and payment verification workflow.
    `,
    image: {
      src: "/images/projects/swiss-energy-placeholder.svg",
      width: 500,
      height: 300,
      alt: "Existing repository fallback graphic for the Swiss Energy Platform Suite",
      fallback: true,
    },
    technologies: [
      "Node.js",
      "MongoDB",
      "Google Sheets API",
      "CSV/XML Processing",
      "PM2",
      "GitHub Actions",
      "Hetzner",
    ],
    period: "Dec 2025 – Present",
    role: "Lead Developer",
    status: "Live Production",
    category: "Internal Tool",
    relatedArticleSlugs: RELATED_ARTICLES["swiss-energy-platform-suite"],
  },
  {
    slug: "personal-budget-finance-manager",
    title: "Personal Budget & Finance Manager",
    description:
      "A personal finance manager built on a true double-entry accounting engine — tracking accounts, transactions, net worth, and profit-and-loss statements with budget analytics and interactive charts. Self-serve authentication and categorized ledgers give a complete, accurate picture of personal cash flow. Built solo with Next.js 15, Prisma, and PostgreSQL.",
    longDescription: `
      A personal finance manager built around a real double-entry accounting engine rather than a simple expense list, giving every transaction a debit and credit for audit-grade accuracy.

      **Key Capabilities:**

      • **Double-Entry Ledger** — Proper accounting entries for every transaction, keeping accounts always balanced
      • **Net Worth Tracking** — Aggregates assets and liabilities into a single trend over time
      • **P&L Statements** — Income vs. expense reporting across configurable periods
      • **Budget Analytics** — Category budgets with progress tracking and interactive charts (Recharts)
      • **Authentication** — Self-serve accounts via NextAuth.js

      **Technical Stack:**

      Next.js 15, TypeScript, PostgreSQL with Prisma ORM, Tailwind CSS, shadcn/ui, NextAuth.js, and Recharts. A solo side project demonstrating modern full-stack patterns on exactly the stack clients hire for.
    `,
    image: {
      src: "/images/projects/budget-app.webp",
      width: 1440,
      height: 900,
      alt: "Budget Planner landing page showing a sample financial health score of 68 out of 100 broken into five weighted pillars",
    },
    technologies: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "shadcn/ui",
      "NextAuth.js",
      "Recharts",
    ],
    period: "Dec 2025 – Present",
    role: "Solo Developer",
    status: "Live Production",
    category: "Finance",
    relatedArticleSlugs: RELATED_ARTICLES["personal-budget-finance-manager"],
    liveUrl: "https://budget.umbra.build",
  },
  {
    slug: "water-billing-system",
    title: "Water Billing System",
    description:
      "Water billing platform for Philippine municipalities, first won through competitive government bidding and now running for more than one municipality on its own on-premises server. Full billing lifecycle from meter reading to payment collection, an offline-first mobile API for meter readers, WebSocket real-time notifications, and a double-entry ledger ensuring audit-grade financial integrity.",
    longDescription: `
      The Water Billing System is a government enterprise platform for Philippine municipal water utilities. It was first won through competitive government bidding, and the same system now runs for more than one municipality, each on its own on-premises server. It manages the full water billing lifecycle from meter reading to payment collection.

      **Key Capabilities:**

      • **Full Billing Lifecycle** — Meter reading capture, consumption calculation, bill generation, payment collection, and receipt issuance in a single integrated workflow
      • **Offline-First Mobile API** — Field workers can record meter readings without connectivity, with automatic synchronization when back online via Laravel Sanctum-secured endpoints
      • **WebSocket Notifications** — Real-time updates via Laravel Reverb for payment confirmations, overdue alerts, and system events
      • **Double-Entry Ledger** — Audit-grade financial integrity with proper accounting entries for every transaction, ensuring full traceability for government audits

      **Technical Stack:**

      Laravel 12 with PHP 8.2+, MySQL 8 for relational data, Alpine.js 3 and Tailwind CSS 3 for the frontend, Laravel Reverb for WebSocket support, Pest PHP for testing, Docker for containerized deployment, and Laravel Sanctum for API authentication.

      **Architecture Highlights:**

      • **Multi-zone billing** — Supports different rate structures across municipal water zones
      • **Penalty and discount engine** — Configurable late payment penalties and early payment discounts
      • **Audit trail** — Every modification to billing records is logged with user attribution and timestamps
      • **Report generation** — Monthly collection reports, outstanding balance summaries, and consumption analytics for municipal officials

      **Impact:**

      Digitized water billing operations for the municipalities it serves, replacing manual ledger-based processes and legacy desktop databases with a system that ensures accurate billing, real-time payment tracking, and audit-ready financial records.
    `,
    image: {
      src: "/images/projects/water-billing.webp",
      width: 1890,
      height: 667,
      alt: "Water Billing System dashboard screenshot",
    },
    technologies: [
      "Laravel 12",
      "PHP 8.2+",
      "MySQL 8",
      "Alpine.js 3",
      "Tailwind CSS 3",
      "Laravel Reverb",
      "Pest PHP",
      "Docker",
      "Laravel Sanctum",
    ],
    period: "Feb 2026 – Present",
    role: "Lead Developer",
    status: "Deployed",
    category: "Government / Enterprise",
    relatedArticleSlugs: RELATED_ARTICLES["water-billing-system"],
  },
  {
    slug: "repsshield",
    title: "REPSShield (AI-Powered Real Estate Tax Compliance)",
    description:
      "Three AI modes protect real estate investors' IRS REP status: agentic time-tracking that auto-classifies activities, RAG advisory over 282 IRS documents, and a 14-check IRS examiner simulation. Multi-provider circuit-breaker failover, calendar sync, Stripe billing, and mobile apps via Capacitor.js round out the platform.",
    longDescription: `
      REPSShield is a purpose-built SaaS platform protecting real estate investors' IRS Real Estate Professional (REP) status under Section 469(c)(7). Qualifying professionals can save $50,000+ annually in taxes by deducting unlimited rental property losses -- but compliance requires 750+ hours of documented real estate activity, material participation, and meticulous recordkeeping.

      **Three AI Modes:**

      • **Agentic Time-Tracking** — AI auto-classifies real estate activities, validates entries against IRS requirements, and provides real-time logging with voice-to-text support
      • **RAG Advisory** — Retrieval-augmented generation over 282 IRS documents, enabling natural-language queries about tax compliance with source citations
      • **14-Check IRS Examiner Simulation** — Runs a comprehensive audit simulation mirroring actual IRS examination procedures to identify compliance gaps before they become problems

      **Key Features & Capabilities:**

      • **Multi-Provider Circuit-Breaker Failover** — Automatic failover across AI providers ensures zero downtime for compliance-critical operations
      • **Calendar Sync** — Google Calendar integration for automatic activity capture and hour tracking
      • **Stripe Billing** — Subscription management with usage-based pricing tiers
      • **Mobile Apps** — Native iOS and Android apps via Capacitor.js for on-the-go time tracking
      • **Audit-Ready Reporting** — Professional, IRS-formatted reports with real-time dashboards and goal tracking
      • **CPA Collaboration** — Secure sharing, role-based team management, and export formats for accounting firms

      **Technical Stack:**

      React 18 frontend, Node.js/Express backend, TypeScript throughout, PostgreSQL 16 (Neon) with Drizzle ORM, Vercel AI SDK v4 for multi-provider AI integration, Stripe for payments, Capacitor.js for mobile, Astro 5 for the marketing site, Cloudflare Workers for edge functions, and Trigger.dev for background jobs.

      **Impact:**

      Protects millions in tax benefits for real estate professionals -- reducing audit anxiety, saving time, and delivering up to 130x ROI for individual users and major efficiency gains for accounting firms.
    `,
    image: {
      src: "/images/projects/repsshield.webp",
      width: 1825,
      height: 816,
      alt: "REPSShield real estate tax compliance platform screenshot",
    },
    technologies: [
      "React 18",
      "Node.js",
      "Express",
      "TypeScript",
      "PostgreSQL 16",
      "Drizzle ORM",
      "Vercel AI SDK v4",
      "Stripe",
      "Capacitor.js",
      "Astro 5",
      "Cloudflare Workers",
      "Trigger.dev",
    ],
    period: "Aug 2025 – Dec 2025",
    role: "Backend Developer",
    status: "Live Production",
    category: "SaaS Platform",
    relatedArticleSlugs: RELATED_ARTICLES.repsshield,
    liveUrl: "https://repsshield.com",
  },
  {
    slug: "memberpulse",
    title: "MemberPulse (SaaS CPD Platform)",
    description:
      "Multi-tenant SaaS for professional associations, built from the ground up: CPD points tracking, courses, events, subscriptions, job boards, directories, and a sponsorship system. Supports both individual and organizational members on live, scalable infrastructure with cross-tenant payment and CRM integrations.",
    longDescription: `
      MemberPulse is a comprehensive multi-tenant SaaS platform designed for professional associations and organizations. The platform features a complete ecosystem including:

      • **Course Management System** — Create, manage, and deliver professional development courses
      • **Event Management** — Full-featured event planning, registration, and management
      • **Subscription System** — Flexible membership tiers and billing management
      • **Job Board** — Career opportunities and professional networking
      • **Business Directory** — Member and organization listings
      • **Sponsorship Management** — Corporate partnership and sponsorship tracking
      • **CPD Points Tracking** — Continuing Professional Development credit system

      Integrated Stripe, Xero, HubSpot, and PayPal for cross-tenant payment processing, CRM synchronization, and automated invoicing. Built with enterprise-grade security, scalability, and multi-tenancy in mind, supporting both individual professionals and large organizations.
    `,
    image: {
      src: "/images/projects/memberpulse.webp",
      width: 1891,
      height: 589,
      alt: "MemberPulse professional association platform screenshot",
    },
    technologies: ["Symfony", "Bootstrap", "Vultr", "PostgreSQL", "OAuth2"],
    period: "Feb 2025 – Aug 2025",
    role: "Lead Developer",
    status: "Live Production",
    category: "SaaS Platform",
    relatedArticleSlugs: RELATED_ARTICLES.memberpulse,
    liveUrl: "https://memberpulse.com.au",
  },
  {
    slug: "playnow",
    title: "PlayNow",
    description:
      "A SaaS marketplace connecting merchants and customers through coupon-based commerce — merchants create and manage deals across goods, venues, and activities while customers discover and purchase them. Built end-to-end from a NestJS API to a Next.js frontend with Stripe payments and a merchant analytics dashboard, delivered as a working beta before handoff.",
    longDescription: `
      PlayNow is a SaaS marketplace platform that connects merchants with customers through a coupon-based commerce system. The platform enables:

      • **Merchant Dashboard** — Comprehensive tools for businesses to create and manage deals
      • **Coupon Management** — Dynamic pricing and promotional campaign tools
      • **Multi-Category Support** — Sports venues, activities, goods, and services
      • **User Experience** — Intuitive interface for discovering and purchasing deals
      • **Payment Integration** — Secure Stripe transaction processing and merchant payouts
      • **Analytics & Reporting** — Performance tracking for merchants and platform metrics

      Built end-to-end from a NestJS API to a Next.js frontend on Vercel. The beta successfully demonstrated the core marketplace functionality before project handoff.
    `,
    image: {
      src: "/images/projects/playnow.webp",
      width: 1836,
      height: 753,
      alt: "PlayNow marketplace screenshot",
    },
    technologies: ["Next.js", "NestJS", "Vercel", "Stripe"],
    period: "Mar 2025 – Apr 2025",
    role: "Solo Developer",
    status: "Beta",
    category: "Marketplace",
    relatedArticleSlugs: [],
    liveUrl: "https://dev.playnow.ae",
  },
  {
    slug: "weather-forecasting-application",
    title: "Weather Forecasting Application",
    description:
      "A React single-page weather application using the OpenWeather API with geolocation-based lookup, current conditions, and multi-day forecasts. A focused front-end project demonstrating third-party API integration, asynchronous data handling, and responsive UI design. The public deployment has been retired; the source remains available on GitHub.",
    image: {
      src: "/images/weather_app.png",
      width: 1870,
      height: 971,
      alt: "Weather Forecasting Application screenshot",
    },
    technologies: ["React", "OpenWeather API", "Vercel", "Geolocation"],
    period: "Jan 2025 – Feb 2025",
    role: "Solo Developer",
    status: "Archived",
    category: "Web App",
    relatedArticleSlugs: [],
    githubUrl: "https://github.com/blank0810/weather-app",
  },
  {
    slug: "edutracker-system",
    title: "EduTracker System",
    description:
      "A Laravel and MySQL reporting tool integrating the Google Sheets and Gmail APIs to automate administrative reporting for an education provider — replacing manual spreadsheet-and-email workflows with scheduled, structured exports and cutting reporting time by around 40%.",
    image: {
      src: "/images/edutracker.jpg",
      width: 755,
      height: 402,
      alt: "EduTracker reporting system screenshot",
    },
    technologies: ["Laravel", "MySQL", "Google APIs", "Reporting"],
    period: "Jul 2024",
    role: "Solo Developer",
    status: "Deployed",
    category: "Education",
    relatedArticleSlugs: [],
  },
  {
    slug: "email-automation-script",
    title: "Email Automation Script",
    description:
      "A Python automation script using the MXroute API to programmatically provision 500+ email accounts, cutting manual setup time by roughly 70% while enforcing consistent configuration and naming conventions across every mailbox.",
    image: {
      src: "/images/email_auto.jpg",
      width: 748,
      height: 393,
      alt: "Email Automation Script project image",
    },
    technologies: ["Python", "MXroute API", "Automation"],
    period: "Jul 2024",
    role: "Solo Developer",
    status: "Completed",
    category: "Automation",
    relatedArticleSlugs: [],
  },
  {
    slug: "m1-web-hris",
    title: "M1 – WEB HRIS",
    description:
      "A cloud-hosted HR information system built in Laravel with SQL Server for MORESCO-1, centralizing employee records across multiple offices with a focus on data integrity, role-based access, and security compliance.",
    image: {
      src: "/images/lgu_hris.jpg",
      width: 534,
      height: 584,
      alt: "M1 WEB HRIS interface screenshot",
    },
    technologies: ["Laravel", "SQL Server", "Cloud", "HR System", "Security"],
    period: "Jan 2024 – Jun 2024",
    role: "Team Developer",
    status: "Deployed",
    category: "Enterprise",
    relatedArticleSlugs: [],
  },
  {
    slug: "m1-helpdesk-system",
    title: "M1-Helpdesk System",
    description:
      "A centralized IT helpdesk platform built in Laravel with SQL Server and VMware-hosted infrastructure for MORESCO-1, streamlining IT ticket intake and resolution across offices and roughly halving average response times.",
    image: {
      src: "/placeholder.svg",
      width: 1200,
      height: 1200,
      alt: "Existing repository fallback image for the M1-Helpdesk System",
      fallback: true,
    },
    technologies: ["Laravel", "SQL Server", "IT Helpdesk", "VMware"],
    period: "Jan 2024 – Jun 2024",
    role: "Lead Developer",
    status: "Deployed",
    category: "Internal Tool",
    relatedArticleSlugs: [],
  },
  {
    slug: "desktop-hris",
    title: "Desktop Human Resources Information System",
    description:
      "A C#/.NET desktop human-resources information system backed by SQL Server, securing payroll and employee records with role-based access while speeding routine HR processing by about 30%. An early internship-era enterprise project.",
    image: {
      src: "/images/lgu_hris.jpg",
      width: 534,
      height: 584,
      alt: "Desktop Human Resources Information System interface screenshot",
    },
    technologies: ["C#.NET", "SQL Server", "Desktop", "HR", "Payroll"],
    period: "Aug 2023 – Jan 2024",
    role: "Lead Developer",
    status: "Deployed",
    category: "Desktop App",
    relatedArticleSlugs: [],
  },
  {
    slug: "file-repository-system",
    title: "File Repository System",
    description:
      "A secure document-management system built in PHP and MySQL with role-based access control and version tracking, giving teams a controlled repository to store, organize, and retrieve documents with a full audit trail.",
    image: {
      src: "/images/file_repo.jpg",
      width: 738,
      height: 477,
      alt: "File Repository System interface screenshot",
    },
    technologies: [
      "PHP",
      "MySQL",
      "Document Management",
      "Security",
      "Version Control",
    ],
    period: "Jun 2023 – Aug 2023",
    role: "Solo Developer",
    status: "Completed",
    category: "Document Management",
    relatedArticleSlugs: [],
  },
  {
    slug: "medical-diagnostic-expert-system",
    title: "Medical Diagnostic Expert System",
    description:
      "An academic rule-based expert system in PHP that applies inference rules over symptom inputs to suggest possible diagnoses — built to explore knowledge representation and decision-support concepts for healthcare.",
    image: {
      src: "/images/expert_sys.jpg",
      width: 718,
      height: 476,
      alt: "Medical Diagnostic Expert System interface screenshot",
    },
    technologies: ["PHP", "Expert Systems", "Healthcare", "Diagnostics"],
    period: "Mar 2023 – May 2023",
    role: "Solo Developer",
    status: "Completed",
    category: "AI / Healthcare",
    relatedArticleSlugs: [],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}

const MONTH_ABBR: Record<string, string> = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
}

export function getProjectStartDate(project?: Project): string | undefined {
  if (!project) return undefined
  const match = project.period.match(/^([A-Za-z]{3})\s+(\d{4})/)
  if (!match) return undefined
  const month = MONTH_ABBR[match[1].toLowerCase()]
  if (!month) return undefined
  return `${match[2]}-${month}`
}
