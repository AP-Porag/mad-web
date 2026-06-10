// content/services.ts

import type { LucideIcon } from "lucide-react"
import {
  BarChart3,
  Bot,
  Boxes,
  Database,
  FileSpreadsheet,
  History,
  Layers,
  Rocket,
  Server,
  Smartphone,
  Webhook,
  Workflow,
} from "lucide-react"

export type ServiceColumn = "build" | "automate" | "fix"

export type BuyerProfile = {
  title: string
  description: string
}

export type ApproachStep = {
  title: string
  description: string
}

export type ServiceFaq = {
  question: string
  answer: string
}

export type Service = {
  id: string
  slug: string
  title: string
  longTitle: string
  megaMenuColumn: ServiceColumn
  tagline: string
  iconName: string
  icon: LucideIcon
  description: string
  metaDescription: string
  stack: string[]
  buyerProfiles: BuyerProfile[]
  deliverables: string[]
  approach: ApproachStep[]
  faqs: ServiceFaq[]
  keywords: string[]
  keyOutcomes: string[]
  isFlagship?: boolean
  showOnHomepage?: boolean
  homepageOrder?: number
}

export const services: Service[] = [
  {
    id: "01",
    slug: "custom-databases",
    title: "Custom Databases",
    longTitle: "Custom database systems for growing businesses.",
    megaMenuColumn: "build",
    tagline: "Replace spreadsheets and disconnected tools with one database your team can actually use.",
    iconName: "Database",
    icon: Database,
    description:
      "Most teams outgrow spreadsheets before they realise it. Shared docs lose history. Tabs multiply. Numbers stop matching. We rebuild that mess as a real database with permissions, validation, search, exports, and a clean web interface the whole team can use from day one.",
    metaDescription:
      "Custom database systems built for teams who outgrew spreadsheets. PostgreSQL, MySQL, MongoDB. Senior developers, real outcomes.",
    stack: ["PostgreSQL", "MySQL", "MongoDB", "Laravel", "Next.js", "React", "TypeScript"],
    buyerProfiles: [
      {
        title: "Operations teams in spreadsheet hell",
        description:
          "You have 8 to 20 spreadsheets that all reference each other. Updates break things. Nobody is sure which file is the source of truth.",
      },
      {
        title: "Growing companies past 10 employees",
        description:
          "Shared Google Sheets stopped scaling. You need user roles, audit history, and a real interface for non-technical staff.",
      },
      {
        title: "Specialist teams with custom workflows",
        description:
          "Logistics, recruiting, healthcare admin, legal — your work doesn't fit any off-the-shelf SaaS, so you've built it in Excel.",
      },
    ],
    deliverables: [
      "Schema designed from your actual workflow — not a generic CRM template",
      "Web app with role-based access for admins, staff, and read-only viewers",
      "Search, filter, sort, and CSV/Excel export on every list view",
      "Validation and history so bad data and accidental changes can be undone",
      "REST or GraphQL API in case you want to integrate other tools later",
      "Documentation and a 60-minute team training session before handoff",
    ],
    approach: [
      {
        title: "Discovery",
        description:
          "We map your current spreadsheets, the people who touch them, and the decisions made from them. One week.",
      },
      {
        title: "Schema design",
        description:
          "We turn that map into a database schema you approve before we write any application code.",
      },
      {
        title: "Build",
        description:
          "Weekly demos. You watch the app come together and steer it as we go, not at the end.",
      },
      {
        title: "Ship and train",
        description:
          "Deploy to production, migrate your existing data, train the team. We stay on hand for the first month.",
      },
    ],
    faqs: [
      {
        question: "How long does a custom database project take?",
        answer:
          "Most projects ship in 4 to 10 weeks. Smaller replacements of a single spreadsheet land closer to 4 weeks. A full operations system with 8 to 12 modules runs 8 to 10 weeks.",
      },
      {
        question: "What happens to the data we already have in spreadsheets?",
        answer:
          "We migrate it. Cleaning duplicates, normalising columns, and importing into the new schema is part of the project. You don't start from an empty database.",
      },
      {
        question: "Can the team use it on phones?",
        answer:
          "Yes. Every interface we build is responsive by default. Staff in the field on iPhones see the same data as managers on a laptop.",
      },
      {
        question: "What if our needs change in six months?",
        answer:
          "The schema and code are documented and built on standard tools — Laravel or Next.js with PostgreSQL or MySQL. Any senior developer can extend it. You can hire us for changes, hire someone else, or hire in-house.",
      },
      {
        question: "Do we own the code?",
        answer:
          "Yes. You get the full source code, the database, and ownership of everything we ship. We don't lock you into a proprietary platform.",
      },
    ],
    keywords: [
      "custom database development",
      "custom database for small business",
      "database management system development",
      "MySQL database developer",
      "PostgreSQL development services",
      "replace spreadsheets with database",
    ],
    keyOutcomes: [
      "Cut weekly admin time by 18 hours for a logistics client",
      "Consolidated 14 spreadsheets into one database for an inventory team",
      "Eliminated duplicate data entry across four departments",
    ],
    isFlagship: true,
    showOnHomepage: true,
    homepageOrder: 1,
  },
  {
    id: "02",
    slug: "excel-to-web",
    title: "Excel to Web App",
    longTitle: "Turn your Excel sheets into a web application.",
    megaMenuColumn: "build",
    tagline: "One complicated spreadsheet rebuilt as a multi-user web app with permissions and history.",
    iconName: "FileSpreadsheet",
    icon: FileSpreadsheet,
    description:
      "Many businesses run on a single Excel file that's grown for years. Formulas reference other tabs, version history lives in filename suffixes, and only one person fully understands it. We rebuild that file as a proper web app — same logic, same numbers, with proper users, validation, and a real audit trail.",
    metaDescription:
      "Convert Excel spreadsheets to web applications. Multi-user access, validation, history. Built by senior developers in 4–8 weeks.",
    stack: ["Next.js", "Laravel", "PostgreSQL", "React", "TypeScript", "Tailwind CSS"],
    buyerProfiles: [
      {
        title: "Operations managers with the master spreadsheet",
        description:
          "You're the only one who fully understands the file. Every leave day or sick day stalls the whole team.",
      },
      {
        title: "Service businesses managing clients in Excel",
        description:
          "Agencies, clinics, accountants, consultants — client data, invoicing, tasks, all in one growing file.",
      },
      {
        title: "Teams that hit Excel's real limits",
        description:
          "Calculations are slow. Multiple people overwrite each other's edits. The file size keeps growing and crashes happen.",
      },
    ],
    deliverables: [
      "All existing formulas and logic reproduced in code, with test cases that match Excel outputs",
      "Multi-user access with per-user permissions and edit history",
      "Forms that validate input on the way in, not after",
      "Search, filter, and export back to Excel or CSV for anyone who still wants it",
      "Imports for your existing data so you start with what you have",
      "Hosted on Vercel or your VPS with daily backups",
    ],
    approach: [
      {
        title: "Audit the workbook",
        description:
          "We walk through every tab with whoever knows the file. Calculations get documented in plain English.",
      },
      {
        title: "Replicate the logic",
        description:
          "We rebuild the same calculations in code with automated tests that compare results to the Excel outputs.",
      },
      {
        title: "Build the interface",
        description:
          "Forms, tables, dashboards. Designed to look familiar to people who know the spreadsheet.",
      },
      {
        title: "Migrate and switch",
        description:
          "Import historical data, run both systems in parallel for a week, then retire the spreadsheet.",
      },
    ],
    faqs: [
      {
        question: "Will the numbers match what Excel currently shows?",
        answer:
          "Yes. Every calculation is verified against the existing spreadsheet outputs before launch. Automated tests catch any drift.",
      },
      {
        question: "How long does it take to convert an Excel file?",
        answer:
          "Simple files with one or two sheets ship in 3 to 5 weeks. Larger workbooks with 10 plus tabs and heavy formulas run 6 to 10 weeks.",
      },
      {
        question: "Can we still export to Excel?",
        answer:
          "Yes. Every list and report exports to Excel or CSV with one click. Useful for anyone on the team who is still attached to Excel for ad-hoc analysis.",
      },
      {
        question: "What if our spreadsheet has 50,000 rows?",
        answer:
          "Better. Web apps backed by a real database handle hundreds of thousands of rows without slowing down. Excel starts crawling at around 20,000.",
      },
    ],
    keywords: [
      "convert excel to web app",
      "excel to web application",
      "spreadsheet to database",
      "excel replacement software",
      "spreadsheet to web app conversion",
    ],
    keyOutcomes: [
      "Replaced a 47-tab pricing workbook with a 4-person web app",
      "Cut quote-generation time from 25 minutes to 90 seconds",
      "Eliminated duplicate-entry errors in monthly reporting",
    ],
    showOnHomepage: true,
    homepageOrder: 2,
  },
  {
    id: "03",
    slug: "admin-panels",
    title: "Admin Panels & Dashboards",
    longTitle: "Internal admin panels and business dashboards.",
    megaMenuColumn: "build",
    tagline: "The internal tool your team actually wants to use — built around your real workflow.",
    iconName: "BarChart3",
    icon: BarChart3,
    description:
      "Every company past 10 people needs an internal tool. Most build it on Retool or Notion and outgrow it. We build admin panels and dashboards that match how your team actually works, with real-time data, custom workflows, and role-based access from day one.",
    metaDescription:
      "Internal admin panels and dashboards built for operations teams. Custom workflows, real-time data, role-based access.",
    stack: ["Next.js", "React", "shadcn/ui", "PostgreSQL", "Laravel", "Tailwind CSS"],
    buyerProfiles: [
      {
        title: "SaaS founders past product-market fit",
        description:
          "Customer success, billing, and ops need an internal view that the public app doesn't expose. Retool is fine, until it isn't.",
      },
      {
        title: "Operations leads at fast-growing companies",
        description:
          "You have data across Stripe, Shopify, your database, and three spreadsheets. You need one dashboard showing what matters.",
      },
      {
        title: "Teams running on no-code that hit limits",
        description:
          "Airtable, Glide, Bubble — fine until you need real performance, custom logic, or hundreds of thousands of records.",
      },
    ],
    deliverables: [
      "Custom UI built around the actual workflow, not a generic CRUD grid",
      "Role-based access — admins, agents, viewers, custom roles",
      "Real-time data with refresh on save and live updates where it matters",
      "Search, filter, bulk actions, and exports on every list view",
      "Audit log of who did what and when",
      "Single sign-on with Google or Microsoft if your team uses Workspace",
    ],
    approach: [
      {
        title: "Workflow mapping",
        description:
          "We sit with the people who'll use the tool every day. We map what they do, what slows them down, what they wish was one click.",
      },
      {
        title: "Wireframes first",
        description:
          "Low-fidelity wireframes show layout and flow before any pixel work. Easier to change a wireframe than rebuild a screen.",
      },
      {
        title: "Build to brand",
        description:
          "Final UI uses your brand and shadcn/ui components so the tool feels like part of your product, not a generic admin.",
      },
      {
        title: "Ship and iterate",
        description:
          "Launch in stages. Watch real users use it. Adjust the friction points in the second week.",
      },
    ],
    faqs: [
      {
        question: "How is this different from Retool or Internal.io?",
        answer:
          "Those are great for simple internal tools. We build for cases where you've outgrown them — custom UI, complex workflows, performance with millions of records, and a codebase you own.",
      },
      {
        question: "Can it connect to our existing database?",
        answer:
          "Yes. We connect to your existing PostgreSQL, MySQL, MongoDB, or read-only replicas. We don't force you to migrate.",
      },
      {
        question: "What about authentication and security?",
        answer:
          "Single sign-on with Google Workspace, Microsoft 365, or Okta. Two-factor authentication. Role-based permissions. Audit logging by default.",
      },
      {
        question: "How long does a dashboard project take?",
        answer:
          "A focused dashboard with 4 to 6 views ships in 3 to 5 weeks. A full admin panel for a SaaS product is usually 6 to 10 weeks.",
      },
    ],
    keywords: [
      "internal admin panel development",
      "custom admin dashboard",
      "internal tool development",
      "business dashboard developer",
      "custom internal tools",
    ],
    keyOutcomes: [
      "Replaced a Retool app handling 2M+ rows with a faster custom build",
      "Cut customer-support resolution time by 40% with a unified agent view",
      "Built a real-time ops dashboard tracking 8 data sources in one place",
    ],
    showOnHomepage: true,
    homepageOrder: 3,
  },
  {
    id: "04",
    slug: "saas-mvp",
    title: "SaaS MVP",
    longTitle: "SaaS MVP development for non-technical founders.",
    megaMenuColumn: "build",
    tagline: "A working product in 8–12 weeks. Auth, payments, and the feature that makes it real.",
    iconName: "Rocket",
    icon: Rocket,
    description:
      "Most MVP shops ship something demo-ready but not user-ready. We build SaaS MVPs that real customers can sign up for, pay for, and use without you holding their hand. Auth, billing, the core feature loop, and the analytics to know what's working — all in 8 to 12 weeks.",
    metaDescription:
      "SaaS MVP development for founders. Working product in 8–12 weeks. Auth, payments, core features, ready for real users.",
    stack: ["Next.js", "TypeScript", "Stripe", "Postgres", "Tailwind CSS", "Resend", "Vercel"],
    buyerProfiles: [
      {
        title: "Non-technical founders with traction",
        description:
          "You've validated demand with calls, a landing page, or a manual service. You need software to scale beyond what you can do by hand.",
      },
      {
        title: "Operators turning a manual process into a product",
        description:
          "You run a service business and your team has a repeatable process. You want to productise it and sell to others.",
      },
      {
        title: "Funded startups that need to ship before next round",
        description:
          "You raised on a deck. Investors and customers now expect a working product. You need senior engineers, not a junior bootcamp shop.",
      },
    ],
    deliverables: [
      "User authentication with email, Google, and Magic Link",
      "Stripe-powered subscriptions, trials, and billing portal",
      "The two or three core features that make the product useful — built well, not faked",
      "Admin panel for you to see signups, billing, and usage",
      "Transactional email setup (Resend) for verification, password reset, billing receipts",
      "Analytics wired in — Plausible or PostHog — so you can see what users do",
    ],
    approach: [
      {
        title: "Scope to MVP",
        description:
          "We help you cut the feature list to the core loop. Everything else gets a 'next phase' label and stays out of v1.",
      },
      {
        title: "Foundations first",
        description:
          "Auth, billing, deployment, and design system in week one. The boring stuff that every later feature depends on.",
      },
      {
        title: "Build the loop",
        description:
          "The one feature that makes the product valuable. Designed, built, and tested with real data, not lorem ipsum.",
      },
      {
        title: "Launch to real users",
        description:
          "We help you ship to a small group, watch them use it, and fix the rough edges before public launch.",
      },
    ],
    faqs: [
      {
        question: "What stack do you use?",
        answer:
          "Next.js with TypeScript, PostgreSQL, Stripe, and Tailwind. Boring, proven tools that other senior developers can pick up if you bring engineering in-house later.",
      },
      {
        question: "What does an MVP cost?",
        answer:
          "We don't list a price here because it depends on the feature scope. Use the cost estimator for a rough range, or book a 15-minute call for a number tied to your actual plan.",
      },
      {
        question: "Will the MVP scale if it works?",
        answer:
          "Yes. We build on the same stack we use for products serving real production traffic. You'll hit infrastructure limits at tens of thousands of users, not hundreds.",
      },
      {
        question: "Do you take equity instead of cash?",
        answer:
          "No. Cash projects only. Equity work creates conflicts of interest and we've learned the hard way to stay out of cap tables.",
      },
    ],
    keywords: [
      "saas mvp development",
      "mvp developer for startups",
      "build my saas idea",
      "saas development for founders",
      "mvp software development",
    ],
    keyOutcomes: [
      "Shipped a wellness SaaS MVP that hit $4K MRR within 60 days of launch",
      "Built a B2B scheduling product from idea to first paying customer in 10 weeks",
      "Took a manual agency service and productised it — same team now sells to 40+ customers",
    ],
    showOnHomepage: true,
    homepageOrder: 4,
  },
  {
    id: "05",
    slug: "api-integration",
    title: "API Integration",
    longTitle: "API integration and data workflows.",
    megaMenuColumn: "automate",
    tagline: "Connect the tools your business already uses. Stop exporting CSVs.",
    iconName: "Webhook",
    icon: Webhook,
    description:
      "Stripe knows about your payments. Shopify knows about your orders. HubSpot knows about your contacts. None of them know about each other. We connect them — directly, with webhooks and a small middle layer that handles retries, errors, and the edge cases nobody plans for.",
    metaDescription:
      "API integration services. Connect Stripe, Shopify, HubSpot, custom partner APIs. Stop exporting CSVs. Start automating.",
    stack: ["Node.js", "TypeScript", "Next.js", "PostgreSQL", "BullMQ", "Webhooks"],
    buyerProfiles: [
      {
        title: "Ecommerce teams stitching together SaaS",
        description:
          "Shopify, Klaviyo, ShipStation, accounting — each holds part of the truth. CSVs move between them every Monday.",
      },
      {
        title: "Sales operations tired of manual data work",
        description:
          "Your CRM should auto-update when deals close in another tool. It doesn't. Someone exports and re-imports every week.",
      },
      {
        title: "Companies with partner integrations on the roadmap",
        description:
          "Customers ask for a Zapier integration, a webhook, or a partner-API connection. You don't have engineering bandwidth.",
      },
    ],
    deliverables: [
      "Direct API connections between your existing tools — no Zapier middleman",
      "Webhook handlers with retries, dead-letter queues, and proper error logging",
      "A small admin view to see the sync status and re-run failed jobs",
      "Documented endpoints and clear ownership of which system is the source of truth",
      "Monitoring and alerts when an integration breaks",
      "Optional: Zapier or Make integration so non-technical users can extend it",
    ],
    approach: [
      {
        title: "Map the data flow",
        description:
          "We document which system owns which field, where data moves, and where conflicts happen today.",
      },
      {
        title: "Pick the source of truth",
        description:
          "Half of integration projects fail because nobody agreed which system wins. We force that decision before code.",
      },
      {
        title: "Build and harden",
        description:
          "Webhook handlers, queues, retries. We handle the failure cases first, the happy path second.",
      },
      {
        title: "Monitor and hand off",
        description:
          "Logs, alerts, a runbook. You'll know when something breaks and how to fix it without calling us.",
      },
    ],
    faqs: [
      {
        question: "Can't we just use Zapier?",
        answer:
          "For simple workflows, yes. We build custom integrations when you hit Zapier's limits — high volume, complex logic, sensitive data, or per-record cost making Zapier uneconomical.",
      },
      {
        question: "How do you handle API rate limits?",
        answer:
          "Queues with proper backoff, batching where allowed, and caching of stable data. We don't get your account throttled.",
      },
      {
        question: "What if the partner API changes?",
        answer:
          "Versioned integrations and version-pinned SDKs. We watch deprecation notices and update before the old version stops working.",
      },
      {
        question: "Where does the integration run?",
        answer:
          "Usually Vercel Functions or a small Node service on your VPS. We pick based on volume and how often it runs.",
      },
    ],
    keywords: [
      "api integration services",
      "third-party api integration",
      "data integration developer",
      "stripe integration developer",
      "shopify api integration",
      "hubspot integration",
    ],
    keyOutcomes: [
      "Connected Shopify, ShipStation, and Xero so orders flow automatically end-to-end",
      "Replaced a 6-step Zapier workflow with one webhook — 12x faster, half the cost",
      "Built a custom HubSpot ↔ in-house database sync handling 50K records daily",
    ],
    showOnHomepage: true,
    homepageOrder: 5,
  },
  {
    id: "06",
    slug: "web-scraping",
    title: "Web Scraping & Data Pipelines",
    longTitle: "Web scraping and automated data pipelines.",
    megaMenuColumn: "automate",
    tagline: "Pull pricing, listings, leads, or market data on a schedule. Clean, deduped, ready to use.",
    iconName: "Workflow",
    icon: Workflow,
    description:
      "Your competitors publish prices. Public registries publish company data. Job boards publish listings. We build scrapers that pull that data on a schedule, clean and deduplicate it, and pipe it into your database or dashboard — without you having to think about it.",
    metaDescription:
      "B2B web scraping and data pipelines. Automated extraction, cleaning, deduplication. Daily reports to your dashboard or inbox.",
    stack: ["Python", "Playwright", "Node.js", "PostgreSQL", "Redis", "BullMQ"],
    buyerProfiles: [
      {
        title: "Pricing and market-intel teams",
        description:
          "You need competitor prices, product availability, or market signals daily — and a junior intern with a browser isn't scaling.",
      },
      {
        title: "Sales and lead-generation teams",
        description:
          "You want clean contact lists from directories, registries, or events — without the cost of buying outdated data.",
      },
      {
        title: "Data teams enriching internal databases",
        description:
          "Your CRM has names and companies. You need everything else — funding rounds, sizes, tech stacks — pulled from public sources.",
      },
    ],
    deliverables: [
      "Scrapers built with Playwright or Scrapy, hardened against layout changes",
      "Scheduled jobs running daily, hourly, or on-demand via API",
      "Cleaning, deduplication, and validation built into the pipeline",
      "Output to your database, a Google Sheet, an email digest, or all three",
      "Proxy rotation and politeness rules so we don't get blocked",
      "Monitoring that alerts you when a scraper starts returning bad data",
    ],
    approach: [
      {
        title: "Source discovery",
        description:
          "We identify the sites or APIs that have the data you need, check their terms, and pick a legal path.",
      },
      {
        title: "Build the extractor",
        description:
          "Playwright for JavaScript-heavy sites, Scrapy for high-volume static sites, API where one is available.",
      },
      {
        title: "Clean and structure",
        description:
          "Deduplication, normalisation, validation. Bad data is filtered before it reaches your database.",
      },
      {
        title: "Schedule and monitor",
        description:
          "Runs on a schedule. Alerts if a scraper breaks. You get clean data, not a maintenance project.",
      },
    ],
    faqs: [
      {
        question: "Is web scraping legal?",
        answer:
          "Scraping public data is generally legal. We respect robots.txt, terms of service, and copyright. Projects that would clearly violate ToS or data-protection law, we decline.",
      },
      {
        question: "How do you handle anti-scraping protections?",
        answer:
          "Headless browsers with realistic fingerprints, rotating residential proxies for tough targets, and rate limiting that mimics a real user. We don't promise to bypass every site — some are intentionally hard, and we'll tell you upfront.",
      },
      {
        question: "What happens when the target site changes?",
        answer:
          "Selectors break. We design scrapers to fail loudly with monitoring, then fix them. A monthly maintenance retainer keeps things running smoothly.",
      },
      {
        question: "How fresh can the data be?",
        answer:
          "From real-time for small targets, to daily for thousands of pages, to weekly for very large jobs. We size the schedule to the volume.",
      },
    ],
    keywords: [
      "web scraping services",
      "data extraction developer",
      "automated data pipeline",
      "b2b web scraping",
      "competitor price monitoring",
      "lead scraping",
    ],
    keyOutcomes: [
      "Built a daily price-monitoring pipeline tracking 40K products across 12 competitor sites",
      "Replaced a manual sales-research process with a scraper feeding 2K leads per month",
      "Pulled and cleaned 180K company records from a public registry in 4 days",
    ],
    showOnHomepage: true,
    homepageOrder: 6,
  },
  {
    id: "07",
    slug: "ai-integration",
    title: "AI Integration & Chatbots",
    longTitle: "AI integration for the systems you already have.",
    megaMenuColumn: "automate",
    tagline: "Add AI where it earns its place. Chatbots, summarisation, smart search, MCP servers.",
    iconName: "Bot",
    icon: Bot,
    description:
      "We're not an AI agency. We're a software studio that ships AI integrations competently. Chatbots trained on your knowledge base, document summarisation that actually works, smart search across your data, MCP servers for agentic workflows — built into the products you already have.",
    metaDescription:
      "AI integration for business apps. Custom chatbots, document summarisation, smart search, MCP servers. No hype, real outcomes.",
    stack: ["OpenAI", "Anthropic Claude", "Google Gemini", "LangChain", "Vector DBs", "Next.js", "Node.js"],
    buyerProfiles: [
      {
        title: "Support teams swamped by repetitive questions",
        description:
          "60% of incoming tickets are 'where is my order?' or 'how do I reset my password?'. A trained chatbot deflects most of them.",
      },
      {
        title: "Companies sitting on document libraries",
        description:
          "PDFs, contracts, internal wikis. People can't find what they need. Semantic search finds it in one query.",
      },
      {
        title: "Product teams adding AI features carefully",
        description:
          "You want AI in your product without shipping the hallucinating demo every other startup released last year.",
      },
    ],
    deliverables: [
      "Chatbot trained on your knowledge base — docs, help centre, internal wiki",
      "Semantic search that actually finds the right document",
      "Document summarisation for contracts, reports, support tickets",
      "Custom MCP servers exposing your internal tools to AI agents",
      "Guardrails, fallback flows, and the ability to hand off to a human cleanly",
      "Cost monitoring and rate limiting so AI spend stays predictable",
    ],
    approach: [
      {
        title: "Honest scoping",
        description:
          "We tell you which of your problems AI actually solves and which it makes worse. Not every project should ship with AI.",
      },
      {
        title: "Pick the model and stack",
        description:
          "OpenAI, Claude, or Gemini — chosen by capability and price for your task, not brand loyalty.",
      },
      {
        title: "Build with guardrails",
        description:
          "Prompts versioned in code, output validated, fallback to human when confidence is low. No silent hallucinations.",
      },
      {
        title: "Measure and iterate",
        description:
          "Track deflection rate, satisfaction, and cost per interaction. We tune until the numbers actually justify the spend.",
      },
    ],
    faqs: [
      {
        question: "Will the chatbot make up answers?",
        answer:
          "Not if it's built right. We use retrieval-augmented generation, ground every response in your actual content, and route uncertain queries to a human. Hallucinations come from poorly built systems, not from AI being magic.",
      },
      {
        question: "Which AI model should we use?",
        answer:
          "Depends on the task. Claude is strong for reasoning and writing, GPT-4 for breadth, Gemini for cost-sensitive bulk tasks. We benchmark on your data before recommending.",
      },
      {
        question: "What's an MCP server and do we need one?",
        answer:
          "Model Context Protocol — a way to expose your internal tools to AI agents (Claude, Cursor, etc.) so they can read and act on your systems. Useful if your team uses AI tools for internal work.",
      },
      {
        question: "How much does running AI cost in production?",
        answer:
          "Highly variable. A support chatbot for a small business runs $50 to $300 a month in API costs. We monitor and cap so it doesn't surprise you.",
      },
    ],
    keywords: [
      "ai integration services",
      "custom chatbot development",
      "ai chatbot for business",
      "openai integration",
      "claude integration",
      "mcp server development",
      "rag chatbot",
    ],
    keyOutcomes: [
      "Built a support chatbot that deflected 47% of tickets for a B2B SaaS",
      "Added semantic search across 12K internal documents for a legal team",
      "Shipped a custom MCP server connecting Claude to a logistics company's internal database",
    ],
    showOnHomepage: false,
  },
  {
    id: "08",
    slug: "mobile-apps",
    title: "Mobile Apps",
    longTitle: "Mobile apps for iOS and Android.",
    megaMenuColumn: "automate",
    tagline: "React Native or Flutter, both stores, one codebase, real backend integration.",
    iconName: "Smartphone",
    icon: Smartphone,
    description:
      "Native-feeling apps shipped to both the App Store and Google Play from one codebase. We use React Native or Flutter depending on what your team can maintain, with a proper backend, push notifications, and the boring App Store submission work handled.",
    metaDescription:
      "Mobile app development for iOS and Android. React Native and Flutter. One codebase, both stores, real backend integration.",
    stack: ["React Native", "Expo", "Flutter", "TypeScript", "Node.js", "PostgreSQL", "Firebase"],
    buyerProfiles: [
      {
        title: "Web product teams adding a mobile companion",
        description:
          "Your SaaS lives on the web. Customers ask for an app to use it on the go. You want feature parity, not a worse mobile site.",
      },
      {
        title: "Service businesses with field teams",
        description:
          "Drivers, technicians, inspectors. Staff in the field need a phone app, not a desktop dashboard.",
      },
      {
        title: "Founders launching mobile-first products",
        description:
          "Your idea only makes sense on a phone. You need an MVP that ships to both stores in a single project.",
      },
    ],
    deliverables: [
      "App built once, shipped to both iOS and Android",
      "Native modules for the parts that need it — camera, push, location, in-app purchase",
      "Proper backend with auth, sync, and offline support where it makes sense",
      "App Store and Play Store submission handled — including the screenshots and copy",
      "Crash reporting and analytics wired in (Sentry, PostHog, Firebase)",
      "Over-the-air updates so you can ship fixes without app store review",
    ],
    approach: [
      {
        title: "Choose the stack honestly",
        description:
          "React Native if you have React developers. Flutter if you don't. Native if you genuinely need it — we'll say so.",
      },
      {
        title: "Design for thumb",
        description:
          "Mobile UIs aren't shrunken websites. Layouts, gestures, and navigation designed around how phones are actually held.",
      },
      {
        title: "Build the backend in parallel",
        description:
          "Real apps need a real backend. We build the API alongside the app so the launch isn't blocked by either side.",
      },
      {
        title: "Submit and survive review",
        description:
          "App Store and Play Store reviews reject for surprising reasons. We've shipped enough apps to handle the common ones.",
      },
    ],
    faqs: [
      {
        question: "React Native or Flutter?",
        answer:
          "If you already have React or web developers, React Native. If you don't, Flutter is often easier to maintain. Both produce apps that feel native when built well.",
      },
      {
        question: "Can we share code with our web app?",
        answer:
          "With React Native, yes — business logic, types, and API clients share cleanly. UI components don't, by design.",
      },
      {
        question: "How long does a mobile MVP take?",
        answer:
          "A focused app with auth, 3 or 4 screens, and a basic backend ships in 8 to 12 weeks. More complex apps with offline, payments, or social features run 12 to 20 weeks.",
      },
      {
        question: "What about App Store fees and developer accounts?",
        answer:
          "Apple charges $99/year, Google charges $25 once. You own the accounts. We help set them up but they stay in your name.",
      },
    ],
    keywords: [
      "mobile app development",
      "react native developer",
      "flutter developer",
      "ios android app development",
      "cross platform mobile app",
    ],
    keyOutcomes: [
      "Shipped a logistics app for drivers managing 200+ deliveries per day",
      "Built a wellness mobile app to companion an existing web SaaS — same backend, native feel",
      "Released a marketplace app to both stores in 11 weeks, no review rejections",
    ],
    showOnHomepage: false,
  },
  {
    id: "09",
    slug: "legacy-modernization",
    title: "Legacy Modernization",
    longTitle: "Legacy system modernization.",
    megaMenuColumn: "fix",
    tagline: "Old PHP, jQuery, or unmaintainable WordPress, rebuilt on a stack you can hire for.",
    iconName: "History",
    icon: History,
    description:
      "You inherited an app written in 2014. It works, mostly. Nobody wants to touch it. The original developer is unreachable. We rebuild legacy systems — old PHP, jQuery, unmaintainable WordPress, untouchable codebases — on modern stacks that any senior developer can maintain.",
    metaDescription:
      "Legacy system modernization. Old PHP, jQuery, WordPress rebuilt with Laravel + React. Stable, fast, hirable codebase.",
    stack: ["Laravel", "Next.js", "React", "TypeScript", "PostgreSQL", "Docker"],
    buyerProfiles: [
      {
        title: "Companies with a critical app nobody can maintain",
        description:
          "The system runs your business. The developer who built it left in 2018. Any change is scary and slow.",
      },
      {
        title: "Owners of WordPress sites that became apps",
        description:
          "What started as a marketing site is now a full business application held together with 47 plugins. It's painful and fragile.",
      },
      {
        title: "Companies hitting performance walls",
        description:
          "Pages load in 12 seconds. The database has 400 tables and 2 indexes. You've been told to 'just rewrite it' for years.",
      },
    ],
    deliverables: [
      "Migration plan with stages so the old system keeps running until the new one is ready",
      "Modern codebase on Laravel + React, Next.js, or whatever fits your team",
      "Data migration with verification — every row accounted for",
      "Feature parity by default; new features only when you ask",
      "Documentation written for the next developer, not for you",
      "Performance and security audit at the end of the project",
    ],
    approach: [
      {
        title: "Audit the existing system",
        description:
          "Code review, dependency audit, database analysis, performance profiling. We map what's there before we touch anything.",
      },
      {
        title: "Plan the migration in stages",
        description:
          "Big-bang rewrites fail. We move feature areas one at a time, with the old and new systems both running.",
      },
      {
        title: "Rebuild and migrate data",
        description:
          "Modern stack, modern patterns. Data migration is automated, repeatable, and verified before each cutover.",
      },
      {
        title: "Cutover and decommission",
        description:
          "Switch traffic to the new system. Old system stays as read-only backup for 90 days, then retired.",
      },
    ],
    faqs: [
      {
        question: "Won't a rewrite take longer than just fixing what we have?",
        answer:
          "Sometimes. We start with an audit and tell you honestly whether incremental fixes will get you there or whether a rewrite is justified. We've talked clients out of rewrites that didn't need to happen.",
      },
      {
        question: "What about the data?",
        answer:
          "Data migration is a serious part of the project, not an afterthought. Every row is accounted for, validated, and verified before cutover. We've never lost client data in a migration.",
      },
      {
        question: "Will users notice the change?",
        answer:
          "If we do it right, yes — in good ways. Faster, more reliable, often better UI. We can preserve the existing layout if change-aversion is a concern.",
      },
      {
        question: "Do you work on WordPress?",
        answer:
          "We don't build new WordPress projects. We do modernize WordPress sites that grew into full applications — usually by rebuilding them as Laravel or Next.js apps.",
      },
    ],
    keywords: [
      "legacy system modernization",
      "legacy software rewrite",
      "php to laravel migration",
      "wordpress to custom app",
      "application modernization services",
    ],
    keyOutcomes: [
      "Rewrote a 2012-era PHP CRM into Laravel + React — same features, 8x faster page loads",
      "Migrated a WordPress + WooCommerce site with 80 custom plugins to a clean Next.js stack",
      "Modernised a 14-year-old internal app the original developer never documented",
    ],
    showOnHomepage: false,
  },
  {
    id: "10",
    slug: "hosting",
    title: "Hosting & Maintenance",
    longTitle: "Hosting and maintenance for the apps we ship.",
    megaMenuColumn: "fix",
    tagline: "A monthly retainer that keeps your application secure, fast, and online.",
    iconName: "Server",
    icon: Server,
    description:
      "Custom software doesn't run itself. We host and maintain the apps we ship — uptime monitoring, security patches, dependency updates, daily backups, and on-call support when something breaks. Predictable monthly cost, no surprise bills.",
    metaDescription:
      "Hosting and maintenance retainers. Uptime monitoring, security patches, backups, on-call support. For custom apps we ship.",
    stack: ["AWS", "Vercel", "DigitalOcean", "Hetzner", "Cloudflare", "Sentry", "BetterStack"],
    buyerProfiles: [
      {
        title: "Clients who shipped with us and want it to stay shipped",
        description:
          "We built your app. You want someone responsible for keeping it up, patched, and backed up — without hiring a DevOps engineer.",
      },
      {
        title: "Companies with custom software but no engineering team",
        description:
          "Your app was built by another agency or a developer who's gone. You need someone to take over the lights-on work.",
      },
      {
        title: "Founders past launch, before first hire",
        description:
          "You shipped, you have customers, you don't yet have full-time engineers. You need a safe pair of hands until you do.",
      },
    ],
    deliverables: [
      "Uptime monitoring with alerts when the app is slow or down",
      "Daily encrypted backups with documented restore procedures (tested quarterly)",
      "Security patches and dependency updates applied within 72 hours of release",
      "SSL renewal, DNS, and CDN handled — you never see a 'cert expired' page",
      "On-call response for incidents within agreed SLA hours",
      "Monthly report — uptime, incidents, patches applied, what's coming up",
    ],
    approach: [
      {
        title: "Take over the keys",
        description:
          "We audit your hosting setup, document what's running, and become the team that handles renewals, alerts, and incidents.",
      },
      {
        title: "Stabilise",
        description:
          "Monitoring, backups, alerts, dependency hygiene. Quick wins in the first month so nothing slips.",
      },
      {
        title: "Maintain steadily",
        description:
          "Weekly check-ins, monthly patches, quarterly restore drills. Boring work done on schedule.",
      },
      {
        title: "Be on call when it matters",
        description:
          "When the app is down at 11pm, you reach a human. We respond within the SLA you signed up for.",
      },
    ],
    faqs: [
      {
        question: "How much does a retainer cost?",
        answer:
          "Depends on the app's complexity, traffic, and SLA you need. Smaller apps start around $200/month; production SaaS with on-call support runs higher. We quote per app, not per hour.",
      },
      {
        question: "Do we have to use specific hosting?",
        answer:
          "No. We work with whatever you have — AWS, Vercel, DigitalOcean, Hetzner, your own VPS. If you don't have a preference, we'll recommend based on cost and what fits your app.",
      },
      {
        question: "What about new features during the retainer?",
        answer:
          "Small fixes and changes (a few hours a month) are included. Feature work is scoped and quoted as a project — it doesn't quietly eat the maintenance budget.",
      },
      {
        question: "Can we cancel?",
        answer:
          "Monthly retainers, 30 days notice. We hand off documentation, accounts, and runbooks so the next team isn't starting from zero.",
      },
    ],
    keywords: [
      "application hosting and maintenance",
      "saas hosting and support",
      "managed application hosting",
      "devops retainer",
      "ongoing software maintenance",
    ],
    keyOutcomes: [
      "Maintained 99.97% uptime across 14 client applications for the past 12 months",
      "Caught and patched a critical Laravel security release across 9 client apps within 24 hours",
      "Restored a client database from backup within 47 minutes during a hardware failure",
    ],
    showOnHomepage: false,
  },
  {
    id: "11",
    slug: "crms-tools",
    title: "CRMs & Business Tools",
    longTitle: "Custom CRMs and internal business tools.",
    megaMenuColumn: "fix",
    tagline: "Off-the-shelf CRMs don't fit how your team works. We build the version that does.",
    iconName: "Boxes",
    icon: Boxes,
    description:
      "HubSpot is too much for some teams. Pipedrive is too little for others. Salesforce wants $200 per user. We build custom CRMs, inventory tools, booking systems, and the niche internal apps that don't have a perfect SaaS match — designed around how your team actually works.",
    metaDescription:
      "Custom CRMs, inventory systems, booking tools. Built around your team's workflow. Not another generic SaaS.",
    stack: ["Next.js", "Laravel", "PostgreSQL", "React", "shadcn/ui", "Stripe"],
    buyerProfiles: [
      {
        title: "Service businesses with a niche workflow",
        description:
          "Real estate brokerages, recruiting agencies, law firms, clinics. Generic CRMs miss half the fields you actually track.",
      },
      {
        title: "Companies paying too much for too much CRM",
        description:
          "You pay for 80 Salesforce features and use 6. A focused custom tool costs less over three years and fits better today.",
      },
      {
        title: "Operations teams running on spreadsheets and Notion",
        description:
          "Bookings, inventory, jobs — tracked in three places, none of them ideal. A single custom tool replaces all of it.",
      },
    ],
    deliverables: [
      "CRM, booking, inventory, or job-management tool tailored to your workflow",
      "Custom fields, custom statuses, custom pipelines — no 'pretend it fits' workarounds",
      "Role-based access for owners, staff, contractors, and clients (if needed)",
      "Email and SMS notifications via Resend and Twilio",
      "Reports and exports designed around your team's actual reporting needs",
      "Stripe billing if customers pay you through the system",
    ],
    approach: [
      {
        title: "Process mapping",
        description:
          "We sit with your team and map the actual workflow — not the idealised one. What gets done, who does it, where it stalls.",
      },
      {
        title: "Strip and prioritise",
        description:
          "We cut to the 20% of features that drive 80% of value. Everything else is a 'next phase' candidate.",
      },
      {
        title: "Build to fit",
        description:
          "Custom fields, custom flows, custom screens. The tool feels familiar to your team because it mirrors what they already do.",
      },
      {
        title: "Train and adopt",
        description:
          "Real training, not a video. We come in person (virtual or onsite) and walk the team through their actual cases.",
      },
    ],
    faqs: [
      {
        question: "Isn't custom always more expensive than SaaS?",
        answer:
          "Up front, yes. Over three years for a team of 15+ paying $100/user/month, custom usually wins on cost and almost always wins on fit.",
      },
      {
        question: "What about updates and new features?",
        answer:
          "We can add features on a per-project basis or via a retainer. Either way, you own the codebase and can hire anyone to extend it.",
      },
      {
        question: "Can we integrate with our accounting / email / phone system?",
        answer:
          "Yes. Most projects include integrations with Xero, QuickBooks, Mailchimp, Twilio, or whatever the team already uses.",
      },
      {
        question: "How long to ship a working CRM?",
        answer:
          "A focused custom CRM for a small team ships in 6 to 10 weeks. A full ops tool replacing 3 to 4 different systems takes 10 to 14 weeks.",
      },
    ],
    keywords: [
      "custom crm development",
      "custom inventory management software",
      "custom booking system",
      "internal business tools",
      "bespoke crm developer",
    ],
    keyOutcomes: [
      "Replaced HubSpot Enterprise with a custom CRM for a 22-person recruiting agency",
      "Built an inventory and booking system for a clinic chain across 4 locations",
      "Shipped a custom job-management tool that cut quote-to-invoice time by 60%",
    ],
    showOnHomepage: false,
  },
  {
    id: "12",
    slug: "database-tuning",
    title: "Database Migration & Tuning",
    longTitle: "Database migration and performance tuning.",
    megaMenuColumn: "fix",
    tagline: "Slow queries, growing database, or MySQL to PostgreSQL — we audit, optimise, migrate.",
    iconName: "Layers",
    icon: Layers,
    description:
      "Slow pages are usually slow queries. Growing databases hit limits faster than people expect. We audit, profile, and optimise databases — adding the right indexes, rewriting expensive queries, and migrating between engines (MySQL ↔ PostgreSQL ↔ MongoDB) without downtime.",
    metaDescription:
      "Database migration and tuning. PostgreSQL, MySQL, MongoDB. Performance audits, query optimization, zero-downtime migrations.",
    stack: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "pgBouncer", "AWS RDS", "Aurora"],
    buyerProfiles: [
      {
        title: "Engineering leads with a slow product",
        description:
          "Pages load in 8 seconds. Users notice. The team knows it's the database but doesn't have time to fix it properly.",
      },
      {
        title: "Companies migrating off a legacy engine",
        description:
          "Old MySQL or Oracle setup. You want to move to PostgreSQL or Aurora. The data is critical and the downtime budget is zero.",
      },
      {
        title: "Growing SaaS hitting database limits",
        description:
          "Single Postgres instance is creaking. You need read replicas, query optimisation, and a real plan for the next 10x.",
      },
    ],
    deliverables: [
      "Performance audit report with prioritised issues and expected impact",
      "Indexes added, queries rewritten, schema changes proposed and applied with care",
      "Migration plan for engine changes — MySQL to PostgreSQL, or to Aurora, with zero or minimal downtime",
      "Read-replica setup, connection pooling (pgBouncer), and caching where it earns its keep",
      "Monitoring dashboard so you can see query performance over time",
      "Runbook for future scaling steps tied to specific traffic thresholds",
    ],
    approach: [
      {
        title: "Profile and audit",
        description:
          "We run real query analysis on your production database (or a representative replica). Find the worst offenders first.",
      },
      {
        title: "Quick wins",
        description:
          "Indexes, query rewrites, and config tuning that don't need code changes. Most projects see 30 to 70% improvement here alone.",
      },
      {
        title: "Structural fixes",
        description:
          "Schema changes, partitioning, archiving cold data, read replicas. Bigger lifts that need planning and rollout discipline.",
      },
      {
        title: "Migrate (if needed)",
        description:
          "Engine migrations done in stages — replication, dual-writes, switchover, verification. We've done MySQL to PostgreSQL multiple times.",
      },
    ],
    faqs: [
      {
        question: "How do you do a zero-downtime migration?",
        answer:
          "Set up replication from old to new, dual-write during cutover, verify row counts and checksums, switch reads, then switch writes. The exact pattern depends on the engines and the application's tolerance.",
      },
      {
        question: "MySQL or PostgreSQL?",
        answer:
          "PostgreSQL for almost any new project — better JSON support, stronger SQL standard compliance, better extensions. MySQL is fine for legacy continuity. We won't migrate just for the sake of it.",
      },
      {
        question: "What about MongoDB?",
        answer:
          "MongoDB shines for specific workloads — event streams, document-heavy apps, flexible schemas. We've migrated both into and out of MongoDB, depending on what the data actually wants to be.",
      },
      {
        question: "How long does a tuning project take?",
        answer:
          "An audit and quick-wins pass runs 2 to 4 weeks. A full engine migration with structural changes can be 6 to 12 weeks depending on database size and downtime tolerance.",
      },
    ],
    keywords: [
      "database migration services",
      "postgresql performance tuning",
      "mysql to postgresql migration",
      "database optimization",
      "aurora migration",
      "database scaling consultant",
    ],
    keyOutcomes: [
      "Cut average query time from 4.2s to 320ms across a SaaS product's slowest endpoints",
      "Migrated a 1.8TB MySQL database to PostgreSQL Aurora with 4 minutes of total downtime",
      "Added read replicas and connection pooling, supporting 5x traffic growth on the same instance",
    ],
    showOnHomepage: false,
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}

export function getRelatedServices(slug: string, limit = 3): Service[] {
  const current = getServiceBySlug(slug)
  if (!current) return []
  return services
    .filter(
      (service) =>
        service.slug !== slug && service.megaMenuColumn === current.megaMenuColumn
    )
    .slice(0, limit)
}

export function getServicesByColumn(column: ServiceColumn): Service[] {
  return services.filter((service) => service.megaMenuColumn === column)
}

export function getHomepageServices(): Service[] {
  return services
    .filter((service) => service.showOnHomepage)
    .sort((a, b) => (a.homepageOrder ?? 99) - (b.homepageOrder ?? 99))
}





// // content/services.ts
// export type MegaMenuColumn = "build" | "automate" | "fix"

// export type ServiceBuyerProfile = {
//     readonly title: string
//     readonly description: string
// }

// export type ServiceApproachStep = {
//     readonly title: string
//     readonly description: string
// }

// export type ServiceFaq = {
//     readonly question: string
//     readonly answer: string
// }

// export type Service = {
//     readonly id: string
//     readonly slug: string
//     readonly title: string
//     readonly longTitle: string
//     readonly megaMenuColumn: MegaMenuColumn
//     readonly tagline: string
//     readonly iconName: string
//     readonly description: string
//     readonly metaDescription: string
//     readonly stack: ReadonlyArray<string>
//     readonly buyerProfiles: ReadonlyArray<ServiceBuyerProfile>
//     readonly deliverables: ReadonlyArray<string>
//     readonly approach: ReadonlyArray<ServiceApproachStep>
//     readonly faqs: ReadonlyArray<ServiceFaq>
//     readonly keywords: ReadonlyArray<string>
//     readonly keyOutcomes: ReadonlyArray<string>
// }

// export const SERVICES: ReadonlyArray<Service> = [
//     {
//         id: "custom-databases",
//         slug: "custom-databases",
//         title: "Custom Database Systems",
//         longTitle: "Custom database systems for growing businesses",
//         megaMenuColumn: "build",
//         tagline:
//             "Replace spreadsheets and disconnected tools with one database your whole team can use.",
//         iconName: "Database",
//         description:
//             "We design and build custom database systems that fit how your business actually works. From the schema to the admin interface, every piece is built around your real processes — not a generic template.",
//         metaDescription:
//             "Custom database systems for small and growing businesses. Replace messy spreadsheets with one shared, reliable system. Built by senior developers.",
//         stack: ["PostgreSQL", "MySQL", "MongoDB", "Laravel", "Next.js", "Prisma"],
//         buyerProfiles: [
//             {
//                 title: "Operations managers drowning in spreadsheets",
//                 description:
//                     "Your team copies data between five files daily. One person updates a number, three others miss it.",
//             },
//             {
//                 title: "Founders past the manual stage",
//                 description:
//                     "The thing you built to track customers worked at ten. At a hundred, it's breaking.",
//             },
//             {
//                 title: "Teams whose tools don't talk",
//                 description:
//                     "Sales lives in one app, fulfillment in another, finance in a third. You need one source of truth.",
//             },
//         ],
//         deliverables: [
//             "Custom schema designed around your actual data and workflows",
//             "Web-based admin interface for your team",
//             "Role-based permissions and audit logs",
//             "Search, filter, and export tools built in",
//             "Data migration from your current spreadsheets or systems",
//             "Documentation and team training",
//         ],
//         approach: [
//             {
//                 title: "Map your current process",
//                 description:
//                     "We sit with the people who do the work and document what actually happens — not what the org chart says.",
//             },
//             {
//                 title: "Design the schema first",
//                 description:
//                     "Most projects fail because the data model is wrong. We get this right before writing a single line of UI.",
//             },
//             {
//                 title: "Build the smallest useful version",
//                 description:
//                     "You start using it after week two. We expand it based on what your team actually needs, not what we guessed.",
//             },
//             {
//                 title: "Migrate and hand off",
//                 description:
//                     "Your old data moves over. Your team gets trained. You own the code.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "How long does a custom database take to build?",
//                 answer:
//                     "A focused system for a single team takes four to six weeks. A multi-department system takes eight to twelve. We give you a real estimate in the first call, not a range you have to read between the lines of.",
//             },
//             {
//                 question: "Can it connect to the tools we already use?",
//                 answer:
//                     "Yes. We routinely connect to Stripe, QuickBooks, HubSpot, Mailchimp, Google Sheets, Slack, and most things with an API. If your tool has one, we can talk to it.",
//             },
//             {
//                 question: "What happens to our old spreadsheets?",
//                 answer:
//                     "We import the data, clean it as we go, and keep your originals as a backup. Nothing is lost. Your team keeps working in spreadsheets during the build, then we switch over together.",
//             },
//             {
//                 question: "Will we be locked into your hosting?",
//                 answer:
//                     "No. We can host it for you on a monthly retainer, or hand you the code and deploy it on your own servers. Your code is yours.",
//             },
//             {
//                 question: "What if our needs change in six months?",
//                 answer:
//                     "They will. Custom systems are built to change. We design for that from day one and offer a monthly support retainer if you want a steady set of hands.",
//             },
//         ],
//         keywords: [
//             "custom database development",
//             "database management system",
//             "custom database for small business",
//             "mysql database developer",
//             "postgresql developer",
//             "custom database software",
//         ],
//         keyOutcomes: [
//             "One system instead of fifteen spreadsheets",
//             "Real-time visibility into operations",
//             "Hours saved per week per team member",
//             "No more 'which file is the latest' confusion",
//         ],
//     },
//     {
//         id: "excel-to-web",
//         slug: "excel-to-web",
//         title: "Excel to Web Application",
//         longTitle: "Convert your Excel workflow into a real web application",
//         megaMenuColumn: "build",
//         tagline:
//             "Turn the spreadsheet your whole team depends on into proper software.",
//         iconName: "FileSpreadsheet",
//         description:
//             "If your business runs on a spreadsheet that has grown into something nobody else can touch, we rebuild it as a web application. Same logic, real database, multiple users at once, no more broken formulas.",
//         metaDescription:
//             "Convert Excel spreadsheets to web applications. Multi-user, reliable, backed by a real database. Built by senior developers, not no-code patches.",
//         stack: ["Next.js", "Laravel", "PostgreSQL", "MySQL", "React", "TypeScript"],
//         buyerProfiles: [
//             {
//                 title: "Owners of the 'master file'",
//                 description:
//                     "One person built it. Now everyone depends on it. Nobody else knows how it works.",
//             },
//             {
//                 title: "Teams hitting Excel's limits",
//                 description:
//                     "Files crash. Two people edit at once and lose work. VLOOKUPs take a minute to recalculate.",
//             },
//             {
//                 title: "Businesses outgrowing manual processes",
//                 description:
//                     "You started in Excel because it was fast. Now it's slowing you down.",
//             },
//         ],
//         deliverables: [
//             "Web app that mirrors your current spreadsheet logic",
//             "Multi-user editing with conflict handling",
//             "Same formulas and calculations, faster",
//             "Role-based access so people only see what they should",
//             "Export to Excel and CSV for clients who still want files",
//             "Import from your current spreadsheet, with the history intact",
//         ],
//         approach: [
//             {
//                 title: "Audit the spreadsheet",
//                 description:
//                     "We read every sheet, every formula, every macro. We document what it does before we touch it.",
//             },
//             {
//                 title: "Rebuild the logic in code",
//                 description:
//                     "Formulas become functions. Sheets become tables. Macros become endpoints. Everything tested.",
//             },
//             {
//                 title: "Match the interface",
//                 description:
//                     "Your team learns the new tool in an hour because it looks and feels familiar — just faster and shared.",
//             },
//             {
//                 title: "Run both in parallel",
//                 description:
//                     "For two weeks, you use both. We fix anything that doesn't match. Then we switch off the spreadsheet for good.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "How do you handle complex Excel formulas and macros?",
//                 answer:
//                     "Every formula gets rewritten in code with tests. Macros become server-side functions. Pivot tables become real reports. The output is the same; the engine is real software.",
//             },
//             {
//                 question: "What if our spreadsheet has thirty tabs and ten years of history?",
//                 answer:
//                     "That's normal. We audit the whole file, document what each tab does, then rebuild only what's actively used. The historical tabs become a read-only archive.",
//             },
//             {
//                 question: "Can multiple people use it at once?",
//                 answer:
//                     "Yes. That's usually the whole point. Five people can edit different records simultaneously without locking each other out or losing work.",
//             },
//             {
//                 question: "Will it still export to Excel for our clients?",
//                 answer:
//                     "Yes. We add Excel and CSV exports as a standard feature. Your clients keep their familiar files; your team gets out of the spreadsheet trap.",
//             },
//             {
//                 question: "How long does this take?",
//                 answer:
//                     "Three to six weeks for most projects. A single-purpose spreadsheet ships in three. A multi-tab business system takes longer.",
//             },
//         ],
//         keywords: [
//             "convert excel to web app",
//             "excel to web application",
//             "spreadsheet to database",
//             "excel replacement software",
//             "spreadsheet to web app conversion",
//         ],
//         keyOutcomes: [
//             "No more file lock errors",
//             "Real-time updates across the whole team",
//             "Backed up automatically",
//             "Works on any device with a browser",
//         ],
//     },
//     {
//         id: "admin-panels",
//         slug: "admin-panels",
//         title: "Admin Panels & Dashboards",
//         longTitle: "Internal admin panels and business dashboards",
//         megaMenuColumn: "build",
//         tagline:
//             "Internal tools that match the way your team actually works.",
//         iconName: "LayoutDashboard",
//         description:
//             "We build admin panels and dashboards for the work happening inside your business — managing orders, tracking projects, viewing metrics, running operations. Designed for the people who use them every day.",
//         metaDescription:
//             "Custom admin panels and internal dashboards built around your real workflows. Senior developers. Clean code. Ownable.",
//         stack: ["React", "Next.js", "Laravel", "Inertia.js", "Tailwind CSS", "shadcn/ui"],
//         buyerProfiles: [
//             {
//                 title: "Operations teams using off-the-shelf tools that don't quite fit",
//                 description:
//                     "You're paying for features you don't use and missing the three you need most.",
//             },
//             {
//                 title: "Founders past the 'check it in the database' stage",
//                 description:
//                     "Your dev keeps running SQL queries. Your ops lead keeps asking for them.",
//             },
//             {
//                 title: "Teams with their own internal logic",
//                 description:
//                     "Your workflow is specific. Generic tools can't model it. Custom can.",
//             },
//         ],
//         deliverables: [
//             "Clean, fast admin interface built around your workflows",
//             "Role-based access and team management",
//             "Custom reports and metrics",
//             "Bulk actions, filtering, and search",
//             "Activity logs and audit trail",
//             "Integration with the systems you already use",
//         ],
//         approach: [
//             {
//                 title: "Shadow your team",
//                 description:
//                     "We spend a day watching how people actually work. The right interface starts here, not in a design tool.",
//             },
//             {
//                 title: "Build the most-used screens first",
//                 description:
//                     "We focus on the three screens your team will live in. Everything else can wait.",
//             },
//             {
//                 title: "Ship in two-week chunks",
//                 description:
//                     "You start using it after sprint one. Feedback drives sprint two. No surprises at launch.",
//             },
//             {
//                 title: "Polish based on usage",
//                 description:
//                     "We watch how your team uses it, then sharpen the rough edges. Real software gets better in the second month.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "Why not use Retool or a no-code tool?",
//                 answer:
//                     "If your needs are simple, those work fine. Custom makes sense when your logic is specific, your data model is messy, or you want to own the code without a per-seat fee that climbs as you grow.",
//             },
//             {
//                 question: "Can it connect to our existing database?",
//                 answer:
//                     "Yes. The most common pattern is connecting an admin panel to a database your team is already using. No migration, no double-entry.",
//             },
//             {
//                 question: "How long does an admin panel take?",
//                 answer:
//                     "Four to eight weeks. A focused single-team panel takes four. A multi-role system with reporting takes eight or more.",
//             },
//             {
//                 question: "Will it work on mobile?",
//                 answer:
//                     "Yes. Every admin panel we build is responsive by default. Most teams use them on a laptop, but tablet and phone work properly.",
//             },
//             {
//                 question: "Who maintains it after launch?",
//                 answer:
//                     "You can. Your team can. We can. The code is clean and documented. Many clients take a monthly support retainer for steady updates without hiring in-house.",
//             },
//         ],
//         keywords: [
//             "admin panel development",
//             "custom admin dashboard",
//             "internal tool development",
//             "business dashboard developer",
//             "custom admin panel",
//         ],
//         keyOutcomes: [
//             "Faster decisions with real data on hand",
//             "Less time in spreadsheets, more time on work",
//             "Fewer mistakes from manual processes",
//             "Tools that fit your team, not the other way around",
//         ],
//     },
//     {
//         id: "saas-mvp",
//         slug: "saas-mvp",
//         title: "SaaS MVP for Founders",
//         longTitle: "SaaS MVP development for non-technical founders",
//         megaMenuColumn: "build",
//         tagline:
//             "Turn your idea into a working product real users can try.",
//         iconName: "Rocket",
//         description:
//             "We build minimum viable products for founders who need to test their idea with real customers. Production-quality code from day one — no rebuilds when you find traction.",
//         metaDescription:
//             "SaaS MVP development for founders. Production-ready code, not a prototype. Built by senior developers in six to ten weeks.",
//         stack: ["Next.js", "Laravel", "React", "TypeScript", "PostgreSQL", "Stripe"],
//         buyerProfiles: [
//             {
//                 title: "Non-technical founders with a validated idea",
//                 description:
//                     "You've sold it to ten people on paper. Now you need a product they can actually use.",
//             },
//             {
//                 title: "Founders burned by previous developers",
//                 description:
//                     "You've paid for an MVP before that didn't ship, didn't work, or had to be rewritten.",
//             },
//             {
//                 title: "Teams ready to leave the prototype stage",
//                 description:
//                     "You built something in Bubble or Webflow. It got you here. It won't get you further.",
//             },
//         ],
//         deliverables: [
//             "Working SaaS product with user accounts and billing",
//             "Admin dashboard for you to manage users and data",
//             "Stripe or Paddle integration for subscriptions",
//             "Email notifications and onboarding flows",
//             "Analytics so you can see what's happening",
//             "Deployed and live, ready for your first paying customers",
//         ],
//         approach: [
//             {
//                 title: "Cut the scope honestly",
//                 description:
//                     "Most MVP failures are scope failures. We help you decide what's truly needed for launch and what waits for version two.",
//             },
//             {
//                 title: "Build the core flow first",
//                 description:
//                     "The one thing your product must do — onboard, complete, retain — gets built first. Everything else supports it.",
//             },
//             {
//                 title: "Test with real users early",
//                 description:
//                     "After week four, you have something real to put in front of customers. Feedback shapes the rest.",
//             },
//             {
//                 title: "Launch and hand over",
//                 description:
//                     "You go live with a system you understand. You own the code, the database, and the hosting.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "How long does an MVP take?",
//                 answer:
//                     "Six to ten weeks for a focused SaaS product. Anything faster is usually a prototype, not a product. Anything slower is usually scope creep.",
//             },
//             {
//                 question: "What if I'm not sure exactly what to build?",
//                 answer:
//                     "We help you scope it. The first conversation is about what your customers actually need, not what sounds impressive. We push back when scope gets bloated.",
//             },
//             {
//                 question: "Will the code need rewriting later?",
//                 answer:
//                     "No. We use the same stack we'd use for a million-user product, just simpler. You'll add features, not start over.",
//             },
//             {
//                 question: "Do you take equity?",
//                 answer:
//                     "No. We're a software studio, not an investor. You pay for the work, you keep the company.",
//             },
//             {
//                 question: "What happens after launch?",
//                 answer:
//                     "Most founders take a monthly retainer for ongoing development as the product grows. Some take the code and hire in-house. Both work.",
//             },
//         ],
//         keywords: [
//             "saas mvp development",
//             "mvp developer for startups",
//             "build my saas idea",
//             "mvp development agency",
//             "saas mvp builder",
//         ],
//         keyOutcomes: [
//             "A real product, not a slide deck",
//             "Code you can grow on, not throw away",
//             "First paying customers within ten weeks",
//             "Clear roadmap for what comes next",
//         ],
//     },
//     {
//         id: "api-integration",
//         slug: "api-integration",
//         title: "API Integration & Workflows",
//         longTitle: "API integration and automated workflows",
//         megaMenuColumn: "automate",
//         tagline:
//             "Connect the tools you use into one workflow that runs itself.",
//         iconName: "Plug",
//         description:
//             "Most software problems aren't 'we need new software' — they're 'our software doesn't talk to itself.' We build the connections, automations, and workflows that make your existing tools work as one system.",
//         metaDescription:
//             "API integration and workflow automation. Connect Stripe, HubSpot, QuickBooks, Slack, and your custom systems. Built by senior developers.",
//         stack: ["Node.js", "Laravel", "Webhooks", "Zapier API", "REST", "GraphQL"],
//         buyerProfiles: [
//             {
//                 title: "Teams copying data between five tools",
//                 description:
//                     "Sales adds it to the CRM. Someone retypes it in the ops system. Finance retypes it again in QuickBooks.",
//             },
//             {
//                 title: "Businesses with hand-off bottlenecks",
//                 description:
//                     "A new customer means twenty-six steps across six people. Half of them get skipped on a busy day.",
//             },
//             {
//                 title: "Teams paying for Zapier that's outgrown it",
//                 description:
//                     "Your automation runs in Zapier. It costs more than a developer would. It breaks weekly.",
//             },
//         ],
//         deliverables: [
//             "Direct API integrations between your tools",
//             "Webhook handling and event-driven workflows",
//             "Error handling and retry logic that doesn't lose data",
//             "A dashboard to see what's running and what failed",
//             "Documentation so your team understands the flow",
//             "Logging and monitoring so you can prove it worked",
//         ],
//         approach: [
//             {
//                 title: "Map the actual workflow",
//                 description:
//                     "We trace what happens from event to outcome. Most surprises live in the steps nobody documented.",
//             },
//             {
//                 title: "Build the connection layer",
//                 description:
//                     "One service handles the integration. If a tool changes its API, one place changes — not your whole system.",
//             },
//             {
//                 title: "Add proper error handling",
//                 description:
//                     "APIs fail. Networks drop. We handle retries, queues, and alerts so failed work doesn't disappear.",
//             },
//             {
//                 title: "Hand over with documentation",
//                 description:
//                     "Your team gets a runbook. When something breaks at 3 AM, the on-call engineer knows what to do.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "Which APIs do you work with?",
//                 answer:
//                     "Stripe, QuickBooks, HubSpot, Salesforce, Mailchimp, Shopify, WooCommerce, Slack, Twilio, OpenAI, Google Workspace, Microsoft 365 — and most things with documentation. If a tool has an API, we can integrate it.",
//             },
//             {
//                 question: "Is this cheaper than Zapier?",
//                 answer:
//                     "Long-term, yes. Zapier is great for ten zaps. Past that, a custom integration costs less to run and is far more reliable. We give you a real cost comparison in the first call.",
//             },
//             {
//                 question: "What happens when an API changes?",
//                 answer:
//                     "We design for it. Integration logic lives in one layer, separated from your business logic. API changes get handled in days, not weeks.",
//             },
//             {
//                 question: "Can you connect a tool that doesn't have an API?",
//                 answer:
//                     "Sometimes — through email parsing, web scraping, or browser automation. We'll tell you honestly if it's worth doing.",
//             },
//             {
//                 question: "How long do these projects take?",
//                 answer:
//                     "Two to four weeks for a focused integration. Six to ten for a multi-system workflow that replaces an entire manual process.",
//             },
//         ],
//         keywords: [
//             "api integration services",
//             "third-party api integration",
//             "data integration developer",
//             "workflow automation",
//             "custom api development",
//         ],
//         keyOutcomes: [
//             "Hours saved every week from manual data entry",
//             "Fewer mistakes from typing things twice",
//             "Faster customer onboarding",
//             "Real visibility into what's running",
//         ],
//     },
//     {
//         id: "web-scraping",
//         slug: "web-scraping",
//         title: "Web Scraping & Data Pipelines",
//         longTitle: "Web scraping and automated data pipelines",
//         megaMenuColumn: "automate",
//         tagline:
//             "Pull data from the web reliably, into your systems, on schedule.",
//         iconName: "Workflow",
//         description:
//             "We build the scrapers and data pipelines that bring outside data into your business — competitor pricing, lead lists, market signals, public records. Built to handle real-world web pages, not lab examples.",
//         metaDescription:
//             "Custom web scraping and data pipelines for business. Reliable, scheduled, monitored. Built by senior developers — not a Fiverr gig.",
//         stack: ["Python", "Node.js", "Playwright", "Puppeteer", "PostgreSQL", "Airflow"],
//         buyerProfiles: [
//             {
//                 title: "Sales and marketing teams needing fresh data",
//                 description:
//                     "You scrape leads manually. It takes hours. The data is stale by the time you use it.",
//             },
//             {
//                 title: "Pricing and operations teams tracking competitors",
//                 description:
//                     "You check ten competitors weekly. You miss things. Patterns hide in the noise.",
//             },
//             {
//                 title: "Analysts working with public data",
//                 description:
//                     "The data exists on the web. Getting it into a usable shape is a full-time job.",
//             },
//         ],
//         deliverables: [
//             "Reliable scrapers that handle pagination, login, and anti-bot measures",
//             "Scheduled runs with monitoring and alerts",
//             "Clean, deduplicated data in your database",
//             "Dashboard to view results and trigger runs",
//             "Proxy and rotation handling where needed",
//             "Documentation on legal and ethical use",
//         ],
//         approach: [
//             {
//                 title: "Inspect the target sites carefully",
//                 description:
//                     "We check their terms of service, robots.txt, and rate limits. Legal and ethical scraping is the only kind we do.",
//             },
//             {
//                 title: "Build the scraper to handle real pages",
//                 description:
//                     "Sites change. Layouts break. We build with that in mind — selectors that survive, error handling that recovers.",
//             },
//             {
//                 title: "Set up the pipeline",
//                 description:
//                     "Schedule, store, clean, deduplicate. The data shows up in your database, not in a CSV nobody opens.",
//             },
//             {
//                 title: "Monitor and maintain",
//                 description:
//                     "When a site changes its layout, we fix the scraper. Monthly retainers cover this so your data keeps flowing.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "Is web scraping legal?",
//                 answer:
//                     "Often yes, sometimes no. Public data is generally fair game. Logged-in or paywalled data usually isn't. We check each target carefully and tell you honestly what's safe.",
//             },
//             {
//                 question: "How do you handle sites that block scrapers?",
//                 answer:
//                     "With proper rate limiting, residential proxies, browser automation, and respect for what each site allows. We don't hammer servers or get you blacklisted.",
//             },
//             {
//                 question: "What if the target site changes its layout?",
//                 answer:
//                     "Scrapers break. We build with monitoring so you know within hours, and we fix it as part of a monthly retainer. Most clients spend less per month than they would on a single staff hire.",
//             },
//             {
//                 question: "Can you scrape data behind a login?",
//                 answer:
//                     "Only if it's your own login or you have explicit permission. Otherwise no — that crosses a legal line we don't cross.",
//             },
//             {
//                 question: "How fresh can the data be?",
//                 answer:
//                     "From real-time webhooks to hourly, daily, or weekly schedules. The right frequency depends on what you're tracking and the source's rate limits.",
//             },
//         ],
//         keywords: [
//             "web scraping services",
//             "data extraction developer",
//             "automated data pipeline",
//             "custom web scraper",
//             "web scraping company",
//         ],
//         keyOutcomes: [
//             "Fresh data without manual collection",
//             "Patterns you couldn't see at smaller scale",
//             "Faster reactions to market changes",
//             "Hours back from copy-paste work",
//         ],
//     },
//     {
//         id: "ai-integration",
//         slug: "ai-integration",
//         title: "AI Integration & Chatbots",
//         longTitle: "AI integration and chatbots for business apps",
//         megaMenuColumn: "automate",
//         tagline:
//             "Add AI to the systems you already have, in ways that actually help.",
//         iconName: "Sparkles",
//         description:
//             "We add AI features to existing business systems — search, summarization, drafting, classification, customer chat. Practical AI work, no hype. We tell you when it's the right tool and when it isn't.",
//         metaDescription:
//             "Practical AI integration for business apps. Custom chatbots, AI search, document automation. Built by senior developers — not an AI hype shop.",
//         stack: [
//             "OpenAI",
//             "Anthropic Claude",
//             "Google Gemini",
//             "LangChain",
//             "Pinecone",
//             "MCP",
//         ],
//         buyerProfiles: [
//             {
//                 title: "Businesses overwhelmed by their own data",
//                 description:
//                     "Five years of documents. Nobody can find anything. The right AI search makes it usable.",
//             },
//             {
//                 title: "Customer support teams hitting capacity",
//                 description:
//                     "Most tickets are repeats of the same five questions. The right chatbot handles them.",
//             },
//             {
//                 title: "Teams drowning in repetitive writing",
//                 description:
//                     "Drafting reports, summaries, responses. AI does the first 80% so your team does the last 20%.",
//             },
//         ],
//         deliverables: [
//             "Custom chatbots trained on your own content and data",
//             "AI search and Q&A over your documents",
//             "Document summarization and classification",
//             "Workflow automation with AI in the loop",
//             "Cost monitoring and rate limiting",
//             "Human-in-the-loop oversight where it matters",
//         ],
//         approach: [
//             {
//                 title: "Find the real use case",
//                 description:
//                     "Most 'AI projects' would be better as a simple script. We tell you honestly when AI is the right tool.",
//             },
//             {
//                 title: "Pick the right model",
//                 description:
//                     "OpenAI, Claude, Gemini, open-source — each is best at different things. We test what works for your use case.",
//             },
//             {
//                 title: "Build with guardrails",
//                 description:
//                     "AI fails strangely. We add validation, fallbacks, and human review where the stakes are high.",
//             },
//             {
//                 title: "Measure and refine",
//                 description:
//                     "Quality is invisible without measurement. We instrument the system so you can see what's working.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "Should we use GPT, Claude, Gemini, or open-source?",
//                 answer:
//                     "It depends on the task, the data, the cost, and your privacy needs. We test the candidates and tell you which performs best for your specific case.",
//             },
//             {
//                 question: "Can AI access our private data safely?",
//                 answer:
//                     "Yes, with the right architecture. Retrieval-augmented generation keeps your data in your own database. We never send sensitive data to a public API without explicit setup.",
//             },
//             {
//                 question: "How much does AI cost to run?",
//                 answer:
//                     "Anywhere from cents per day to thousands per month, depending on volume and model. We instrument cost tracking from day one and design the system to keep it predictable.",
//             },
//             {
//                 question: "Will it hallucinate?",
//                 answer:
//                     "Less than it used to, but yes. The fix is grounding — making the AI cite its sources and refuse when it doesn't know. We build that in.",
//             },
//             {
//                 question: "What about MCP servers?",
//                 answer:
//                     "Yes, we build MCP servers for businesses connecting AI tools to their own data and workflows. This is a growing area and we're current on it.",
//             },
//         ],
//         keywords: [
//             "ai integration services",
//             "custom chatbot development",
//             "ai integration developer",
//             "openai integration",
//             "claude api integration",
//             "mcp server developer",
//         ],
//         keyOutcomes: [
//             "Faster customer responses",
//             "Fewer hours spent on repetitive writing",
//             "Better search across your own data",
//             "Practical AI features without the hype",
//         ],
//     },
//     {
//         id: "mobile-apps",
//         slug: "mobile-apps",
//         title: "Mobile Apps (iOS & Android)",
//         longTitle: "Mobile app development for iOS and Android",
//         megaMenuColumn: "automate",
//         tagline:
//             "Native-feeling mobile apps from a single codebase.",
//         iconName: "Smartphone",
//         description:
//             "We build cross-platform mobile apps that ship to iOS and Android from one codebase. Best when paired with a web admin panel — most projects need both, and we build them together.",
//         metaDescription:
//             "Mobile app development for iOS and Android. React Native and Flutter. Built by senior developers, paired with web admin where needed.",
//         stack: [
//             "React Native",
//             "Expo",
//             "Flutter",
//             "TypeScript",
//             "Firebase",
//             "Supabase",
//         ],
//         buyerProfiles: [
//             {
//                 title: "Field teams needing offline-friendly tools",
//                 description:
//                     "Drivers, technicians, inspectors. They work where wifi doesn't reach.",
//             },
//             {
//                 title: "SaaS founders who need a mobile companion",
//                 description:
//                     "Your web app works. Your customers want notifications, camera access, and a real app icon.",
//             },
//             {
//                 title: "Businesses with consumer-facing services",
//                 description:
//                     "Booking, ordering, tracking. People expect to do it on their phone.",
//             },
//         ],
//         deliverables: [
//             "Single codebase deploying to iOS and Android",
//             "App Store and Play Store submission",
//             "Push notifications",
//             "Offline mode where appropriate",
//             "Backend API and web admin panel",
//             "Beta testing setup via TestFlight and Play Console",
//         ],
//         approach: [
//             {
//                 title: "Decide which platforms first",
//                 description:
//                     "iOS first, Android first, or both at once. The right answer depends on your customers, not your preference.",
//             },
//             {
//                 title: "Build the backend with web in mind",
//                 description:
//                     "Most mobile apps need a web admin too. We build them together so the data layer works for both.",
//             },
//             {
//                 title: "Ship to beta testers fast",
//                 description:
//                     "By week four, your beta users have it on their phones. Their feedback drives the rest of the build.",
//             },
//             {
//                 title: "Get through app store review",
//                 description:
//                     "Rejections happen. We've shipped enough apps to know what triggers them and how to fix fast.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "React Native or Flutter?",
//                 answer:
//                     "React Native if you also need a web version sharing logic. Flutter if pixel-perfect UI is the priority. We use both depending on the project.",
//             },
//             {
//                 question: "How long does a mobile app take?",
//                 answer:
//                     "Eight to fourteen weeks for a focused app. Less if it's a thin wrapper around an existing web app. More if it needs offline sync, complex animations, or deep platform features.",
//             },
//             {
//                 question: "Do you handle App Store submission?",
//                 answer:
//                     "Yes. We handle the technical submission. You handle the developer accounts and store listings, with our guidance.",
//             },
//             {
//                 question: "Can it work offline?",
//                 answer:
//                     "Yes. We design offline-first when your users need it — field teams, delivery drivers, technicians. Sync handles the conflict resolution.",
//             },
//             {
//                 question: "What about app updates and maintenance?",
//                 answer:
//                     "Mobile apps need ongoing OS support, store policy updates, and dependency upgrades. Most clients take a quarterly maintenance retainer.",
//             },
//         ],
//         keywords: [
//             "mobile app development",
//             "react native developer",
//             "flutter developer",
//             "ios android app developer",
//             "cross-platform mobile app",
//         ],
//         keyOutcomes: [
//             "One codebase, two platforms",
//             "Faster shipping than native-only teams",
//             "Push notifications and offline work where needed",
//             "App store presence backed by real software",
//         ],
//     },
//     {
//         id: "legacy-modernization",
//         slug: "legacy-modernization",
//         title: "Legacy System Modernization",
//         longTitle: "Legacy system modernization without rewriting from scratch",
//         megaMenuColumn: "fix",
//         tagline:
//             "Bring old systems into the present without throwing them out.",
//         iconName: "RefreshCw",
//         description:
//             "We modernize old PHP, jQuery, and legacy systems into current frameworks without losing what works. Most projects don't need a rewrite — they need targeted modernization and a clear migration path.",
//         metaDescription:
//             "Legacy system modernization. PHP, jQuery, and old codebases brought up to current standards. Senior developers who do this work willingly.",
//         stack: ["Laravel", "Next.js", "React", "TypeScript", "Docker", "MySQL"],
//         buyerProfiles: [
//             {
//                 title: "Businesses with a working but ancient system",
//                 description:
//                     "It runs the company. It was built ten years ago. Every change is a risk.",
//             },
//             {
//                 title: "Teams whose original developer is long gone",
//                 description:
//                     "Nobody understands the code. Adding a feature takes weeks. Bug fixes break two other things.",
//             },
//             {
//                 title: "Owners worried about security",
//                 description:
//                     "It's on an old PHP version. The libraries haven't been updated since 2018. You know it's a risk.",
//             },
//         ],
//         deliverables: [
//             "Audit of the existing codebase with honest findings",
//             "Migration plan with phases and risk assessment",
//             "Modernized code with tests",
//             "Database migration with no data loss",
//             "Documentation your future developers can read",
//             "Deployment pipeline and proper hosting",
//         ],
//         approach: [
//             {
//                 title: "Audit honestly",
//                 description:
//                     "We read the code. We test the running system. We tell you what works, what's risky, and what should change first.",
//             },
//             {
//                 title: "Modernize in phases",
//                 description:
//                     "Big-bang rewrites fail. We migrate one module at a time, keeping the old system running until each piece is ready.",
//             },
//             {
//                 title: "Preserve what works",
//                 description:
//                     "Your business logic took years to refine. We preserve it carefully and re-implement only what genuinely needs to change.",
//             },
//             {
//                 title: "Hand over with docs",
//                 description:
//                     "Your team gets a system they can actually read and maintain. Including the next developer who joins.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "Should we rewrite from scratch or modernize in place?",
//                 answer:
//                     "Almost always modernize in place. Full rewrites fail 60% of the time and take twice as long as anyone estimates. We migrate piece by piece while the business keeps running.",
//             },
//             {
//                 question: "How long does modernization take?",
//                 answer:
//                     "It varies. A six-month project is normal for a system that's been running for ten years. A focused module migration can ship in six weeks.",
//             },
//             {
//                 question: "Will we have downtime?",
//                 answer:
//                     "Usually no. We migrate alongside the running system, then switch over in a planned window — often a weekend night with rollback ready.",
//             },
//             {
//                 question: "What about our data?",
//                 answer:
//                     "Migration includes data. We design the new schema to accept your existing data, run a full test migration first, then do the real one with backups in place.",
//             },
//             {
//                 question: "Why is this hard to find help with?",
//                 answer:
//                     "Most agencies refuse legacy work. It's slower, less glamorous, and requires reading old code carefully. We do it willingly because it solves real business pain.",
//             },
//         ],
//         keywords: [
//             "legacy system modernization",
//             "php modernization",
//             "legacy code refactoring",
//             "rewrite legacy application",
//             "modernize old web app",
//         ],
//         keyOutcomes: [
//             "Security patched and current",
//             "Easier to hire developers who can work on it",
//             "Faster feature delivery going forward",
//             "No more 'we can't touch that' systems",
//         ],
//     },
//     {
//         id: "database-tuning",
//         slug: "database-tuning",
//         title: "Database Migration & Tuning",
//         longTitle: "Database migration and performance tuning",
//         megaMenuColumn: "fix",
//         tagline:
//             "Fix the slow queries, painful migrations, and grown-pains in your database.",
//         iconName: "Server",
//         description:
//             "We fix slow databases, migrate between engines, and tune queries that have grown into bottlenecks. Whether you need a MySQL-to-PostgreSQL move or just queries that don't time out, we handle it.",
//         metaDescription:
//             "Database performance tuning and migration. MySQL, PostgreSQL, MongoDB. Speed up slow queries, migrate cleanly, scale properly.",
//         stack: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "AWS RDS", "EXPLAIN ANALYZE"],
//         buyerProfiles: [
//             {
//                 title: "SaaS teams whose database has outgrown its design",
//                 description:
//                     "Queries that ran in milliseconds now take seconds. The product feels slow. Customers notice.",
//             },
//             {
//                 title: "Businesses migrating engines",
//                 description:
//                     "MySQL to PostgreSQL. Self-hosted to managed. The data needs to move without losing anything.",
//             },
//             {
//                 title: "Teams hitting connection or storage limits",
//                 description:
//                     "You've scaled up the instance twice. The next jump is expensive. The actual fix is in the queries.",
//             },
//         ],
//         deliverables: [
//             "Performance audit with the actual bottleneck identified",
//             "Index strategy and query rewrites",
//             "Migration plan with rollback steps",
//             "Schema improvements where they pay off",
//             "Connection pooling and caching where needed",
//             "Documentation of what changed and why",
//         ],
//         approach: [
//             {
//                 title: "Measure first",
//                 description:
//                     "Performance work without measurement is guessing. We profile real queries against real data before changing anything.",
//             },
//             {
//                 title: "Find the actual bottleneck",
//                 description:
//                     "It's usually not where teams think. We identify the 10% of queries causing 90% of the pain.",
//             },
//             {
//                 title: "Fix the highest-impact issues",
//                 description:
//                     "Indexes, query rewrites, schema changes. We change the smallest thing that moves the needle.",
//             },
//             {
//                 title: "Verify and document",
//                 description:
//                     "We re-measure after each change. You see the before and after, and your team knows what was changed.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "Will tuning queries solve our scaling problem?",
//                 answer:
//                     "Often yes. Most 'we need to scale' problems are actually 'we have one bad query' problems. Real scaling comes after the database is tuned, not before.",
//             },
//             {
//                 question: "Can you migrate from MySQL to PostgreSQL safely?",
//                 answer:
//                     "Yes. We've done this migration a number of times. The risk is in the type differences and the queries that depend on them. We test the migration against real data before flipping the switch.",
//             },
//             {
//                 question: "How long does this take?",
//                 answer:
//                     "A focused tuning project takes two to four weeks. A full migration with cutover planning is six to twelve, depending on the size of the system and downtime tolerance.",
//             },
//             {
//                 question: "Will you need access to our production data?",
//                 answer:
//                     "Usually we work against a copy or staging environment. Production access only when necessary and only under your security rules.",
//             },
//             {
//                 question: "What if we're on a managed service like RDS or Cloud SQL?",
//                 answer:
//                     "That's fine. We work with managed databases routinely. The tuning principles are the same; the migration tooling differs slightly.",
//             },
//         ],
//         keywords: [
//             "database performance tuning",
//             "mysql to postgresql migration",
//             "database optimization services",
//             "slow query optimization",
//             "database migration developer",
//         ],
//         keyOutcomes: [
//             "Queries that finish in milliseconds, not seconds",
//             "Lower infrastructure costs",
//             "Migrations that don't lose data",
//             "A database your team can actually work with",
//         ],
//     },
//     {
//         id: "crms-tools",
//         slug: "crms-tools",
//         title: "CRMs & Business Tools",
//         longTitle: "Custom CRMs and business tools for specific industries",
//         megaMenuColumn: "fix",
//         tagline:
//             "When the off-the-shelf CRM doesn't fit, we build the one that does.",
//         iconName: "Briefcase",
//         description:
//             "We build custom CRMs, inventory systems, booking platforms, and industry-specific business tools. For teams whose workflow is too specific for HubSpot, Salesforce, or another generic option.",
//         metaDescription:
//             "Custom CRM and business tool development. Booking systems, inventory tools, industry-specific platforms. Senior developers, ownable code.",
//         stack: ["Laravel", "Next.js", "React", "PostgreSQL", "Stripe", "Twilio"],
//         buyerProfiles: [
//             {
//                 title: "Industry-specific teams forcing generic CRMs to fit",
//                 description:
//                     "Real estate, healthcare, legal, logistics — your process doesn't match what HubSpot was built for.",
//             },
//             {
//                 title: "Businesses with a unique workflow",
//                 description:
//                     "You've customized your CRM to the breaking point. Custom code costs less than another year of workarounds.",
//             },
//             {
//                 title: "Teams paying per-seat fees that don't scale",
//                 description:
//                     "$50 per user per month sounded fine at five users. At fifty, you'd pay for a developer.",
//             },
//         ],
//         deliverables: [
//             "Custom CRM or business tool fit to your industry",
//             "Contact, deal, and pipeline management built around your workflow",
//             "Email and SMS integration",
//             "Reporting and dashboards specific to your business",
//             "Team management with proper roles",
//             "Migration from your current CRM or spreadsheet",
//         ],
//         approach: [
//             {
//                 title: "Watch your sales process in action",
//                 description:
//                     "We follow a deal from first contact to signed contract. Most surprises live in the steps that aren't written down.",
//             },
//             {
//                 title: "Build only what you need",
//                 description:
//                     "Off-the-shelf CRMs have 500 features. You use 20. We build the 20, well.",
//             },
//             {
//                 title: "Make it fast to use",
//                 description:
//                     "If your team hates the CRM, they won't update it. We design for the people who'll use it daily.",
//             },
//             {
//                 title: "Hand over with training",
//                 description:
//                     "Your team gets onboarded. Your data migrates. You own the tool from day one.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "Why build a CRM instead of using HubSpot or Salesforce?",
//                 answer:
//                     "If a standard CRM fits, use it. Custom makes sense when your industry has specific workflows, your data model is different, or you've grown to where per-seat fees cost more than custom development.",
//             },
//             {
//                 question: "Can it do everything HubSpot does?",
//                 answer:
//                     "It can do what your team actually uses. Most CRM features go unused. We build a tool focused on the work that matters, not the demo.",
//             },
//             {
//                 question: "What about email and calendar integration?",
//                 answer:
//                     "Yes. Gmail, Outlook, Google Calendar, and major email-send services integrate cleanly. We handle the auth and sync.",
//             },
//             {
//                 question: "How long does a custom CRM take?",
//                 answer:
//                     "Eight to fourteen weeks for a focused industry-specific tool. Less for a single-purpose internal tool. Longer for a multi-team platform.",
//             },
//             {
//                 question: "Can we migrate our existing CRM data?",
//                 answer:
//                     "Yes. Most CRMs export to CSV or have APIs we can read. The first phase of the project is usually mapping and cleaning the data before import.",
//             },
//         ],
//         keywords: [
//             "custom crm development",
//             "industry-specific crm",
//             "booking system development",
//             "inventory management software",
//             "custom business tools",
//         ],
//         keyOutcomes: [
//             "A CRM that fits your industry exactly",
//             "No more per-seat fees that scale with headcount",
//             "Faster sales cycles from a tool your team uses",
//             "Data and reporting you can't get elsewhere",
//         ],
//     },
//     {
//         id: "hosting",
//         slug: "hosting",
//         title: "Hosting & Maintenance",
//         longTitle: "Hosting and ongoing maintenance for your software",
//         megaMenuColumn: "fix",
//         tagline:
//             "Monthly retainers for the people who don't want to think about servers.",
//         iconName: "Cloud",
//         description:
//             "We host, monitor, update, and maintain custom software so you don't have to. Monthly retainers covering uptime, security patches, backups, and small improvements without per-task billing.",
//         metaDescription:
//             "Hosting and maintenance retainers for custom software. Uptime monitoring, security patches, backups, ongoing improvements.",
//         stack: ["AWS", "DigitalOcean", "Hostinger", "Cloudflare", "Docker", "PM2"],
//         buyerProfiles: [
//             {
//                 title: "Businesses that bought custom software once",
//                 description:
//                     "It works. Nobody updates it. It will break, you just don't know when.",
//             },
//             {
//                 title: "Teams without an in-house DevOps engineer",
//                 description:
//                     "You don't need a full-time hire. You need someone responsible when something breaks.",
//             },
//             {
//                 title: "Owners who want predictable monthly costs",
//                 description:
//                     "Per-task billing is unpredictable. A retainer covers the small stuff so the big stuff stays small.",
//             },
//         ],
//         deliverables: [
//             "Hosting on AWS, DigitalOcean, or your preferred provider",
//             "SSL, DNS, and domain setup",
//             "Daily backups with tested restores",
//             "Monitoring and alerts when something goes wrong",
//             "Monthly security patches and dependency updates",
//             "Small improvements included each month — no per-task fees",
//         ],
//         approach: [
//             {
//                 title: "Audit your current setup",
//                 description:
//                     "We look at hosting, backups, monitoring, and security. We tell you what's at risk before we take it over.",
//             },
//             {
//                 title: "Stabilize first",
//                 description:
//                     "Backups working. Monitoring on. SSL valid. The basics, done right, before anything else.",
//             },
//             {
//                 title: "Take over operations",
//                 description:
//                     "We become responsible. When something breaks at 2 AM, we get the alert, not you.",
//             },
//             {
//                 title: "Improve steadily",
//                 description:
//                     "Monthly retainer includes small improvements. Over a year, your system gets meaningfully better without big invoices.",
//             },
//         ],
//         faqs: [
//             {
//                 question: "How is this different from just hiring a freelancer?",
//                 answer:
//                     "Retainers cover the small recurring work that freelancers skip. Backups, patches, monitoring, dependency updates — the work that prevents the big problems.",
//             },
//             {
//                 question: "Do you host the software yourself?",
//                 answer:
//                     "Yes, on AWS, DigitalOcean, or Hostinger — your choice. Or we manage your existing hosting. We don't lock you into our infrastructure.",
//             },
//             {
//                 question: "What's included in a monthly retainer?",
//                 answer:
//                     "Hosting, monitoring, backups, security patches, dependency updates, SSL renewals, and a few hours of development work each month for small improvements.",
//             },
//             {
//                 question: "What if something major breaks?",
//                 answer:
//                     "Retainers include emergency response. Major work that goes beyond the monthly hours gets quoted separately, but we don't surprise you with bills.",
//             },
//             {
//                 question: "Can we leave at any time?",
//                 answer:
//                     "Yes. Monthly retainers are month-to-month. You own the code and the hosting account. We make leaving easy because most clients don't want to.",
//             },
//         ],
//         keywords: [
//             "hosting and maintenance",
//             "managed hosting for custom software",
//             "website maintenance retainer",
//             "application hosting services",
//             "devops retainer",
//         ],
//         keyOutcomes: [
//             "Predictable monthly cost instead of surprise bills",
//             "Backups that actually work when you need them",
//             "Security patches applied on time",
//             "One number to call when something breaks",
//         ],
//     },
// ]

// export function getServiceBySlug(slug: string): Service | undefined {
//     return SERVICES.find((service) => service.slug === slug)
// }

// export function getServicesByColumn(
//     column: MegaMenuColumn,
// ): ReadonlyArray<Service> {
//     return SERVICES.filter((service) => service.megaMenuColumn === column)
// }

// export const HOMEPAGE_SERVICE_SLUGS: ReadonlyArray<string> = [
//     "custom-databases",
//     "excel-to-web",
//     "admin-panels",
//     "saas-mvp",
//     "api-integration",
//     "web-scraping",
// ]
